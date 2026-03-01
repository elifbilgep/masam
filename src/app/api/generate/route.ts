import { NextRequest, NextResponse } from 'next/server';
import { fal } from '@fal-ai/client';
import { buildPromptForPipeline } from '@/modules/desk-builder/utils/promptBuilder';
import { buildUploadPrompt } from '@/modules/upload-reimagine/utils/promptBuilder';
import { Purpose } from '@/modules/upload-reimagine/types';
import { PipelineOptions } from '@/shared/types/pipeline';

fal.config({ credentials: process.env.FAL_KEY });

async function removeBackground(imageDataUrl: string): Promise<string> {
  const result = await fal.subscribe('fal-ai/birefnet', {
    input: { image_url: imageDataUrl },
  } as Parameters<typeof fal.subscribe>[1]);

  const data = result.data as Record<string, unknown>;
  return extractImageUrl(data);
}

async function uploadToFal(dataUrl: string): Promise<string> {
  if (!dataUrl.startsWith('data:')) return dataUrl;

  const [meta, base64] = dataUrl.split(',');
  const mime = meta.match(/data:(.*?);/)?.[1] ?? 'image/png';
  const buffer = Buffer.from(base64, 'base64');
  const blob = new Blob([buffer], { type: mime });
  const file = new File([blob], 'image.png', { type: mime });
  const url = await fal.storage.upload(file);
  return url;
}

function extractImageUrl(data: Record<string, unknown>): string {
  if (Array.isArray(data?.images) && data.images.length > 0) {
    const first = data.images[0] as Record<string, string>;
    if (first?.url) return first.url;
  }
  if (data?.image && typeof data.image === 'object') {
    const img = data.image as Record<string, string>;
    if (img?.url) return img.url;
  }
  if (typeof data?.output === 'string') return data.output;
  return '';
}

async function runFluxEdit(
  prompt: string,
  snapshotUrl: string,
  productImageUrls: string[] = [],
): Promise<string> {
  const imageUrl = await uploadToFal(snapshotUrl);

  // Ana görsel + ürün referans görselleri
  const allImages = [imageUrl, ...productImageUrls];

  // FLUX.2 Flex Edit — düşük guidance ürün detaylarını korur, yüksek steps kaliteyi artırır
  const result = await fal.subscribe('fal-ai/flux-2-flex/edit', {
    input: {
      prompt,
      image_urls: allImages,
      guidance_scale: 3.5,
      num_inference_steps: 40,
      image_size: 'landscape_16_9',
      output_format: 'png',
    },
  } as Parameters<typeof fal.subscribe>[1]);

  return extractImageUrl(result.data as Record<string, unknown>);
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      mode,
      snapshot,
      vibe,
      products: productIds,
      productImages: productImageUrls = [] as string[],
      options: userOptions = {} as PipelineOptions,
    } = body;

    if (!vibe || !productIds?.length) {
      return NextResponse.json({ error: 'Missing vibe or products' }, { status: 400 });
    }

    // Build prompt based on mode
    let prompt: string;
    if (mode === 'reimagine') {
      const purpose = (body.purpose as Purpose) ?? 'gaming';
      const slots = productIds.map((id: string) => {
        const category = id.split('-')[0];
        const categoryMap: Record<string, string> = {
          kb: 'keyboard', ms: 'mouse', mp: 'mousepad',
          mc: 'microphone', hs: 'headset', wc: 'webcam',
        };
        return { category: categoryMap[category] ?? 'keyboard', productId: id };
      });
      prompt = buildUploadPrompt(vibe, purpose, slots);
    } else {
      prompt = buildPromptForPipeline('flux-edit', vibe, productIds);
    }

    // Optionally remove background
    let imageSource = snapshot;
    if (userOptions?.removeBackground && imageSource?.startsWith('data:')) {
      imageSource = await removeBackground(imageSource);
    }

    if (!imageSource) {
      return NextResponse.json({ error: 'No snapshot provided' }, { status: 400 });
    }

    const imageUrl = await runFluxEdit(prompt, imageSource, productImageUrls);

    if (!imageUrl) {
      return NextResponse.json({ error: 'No image generated' }, { status: 500 });
    }

    return NextResponse.json({ imageUrl });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Generation failed';
    const body = (error as Record<string, unknown>)?.body;
    const detail = (error as Record<string, unknown>)?.detail;
    console.error('Generation error:', message);
    console.error('Error body:', JSON.stringify(body ?? detail ?? error, null, 2));
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
