import { vibes } from '../data/vibes';
import { products } from '../data/products';
import { PipelineId } from '@/shared/types/pipeline';

function resolveParts(vibeId: string, productIds: string[]) {
  const vibe = vibes.find((v) => v.id === vibeId);
  const productNames = productIds
    .map((id) => products.find((p) => p.id === id)?.name)
    .filter(Boolean);

  const productList = productNames.length > 0 ? productNames.join(', ') : 'gaming peripherals';
  const vibePrompt = vibe?.promptSuffix ?? 'professional lighting';

  return { productList, vibePrompt };
}

export function buildPrompt(vibeId: string, productIds: string[]): string {
  const { productList, vibePrompt } = resolveParts(vibeId, productIds);

  return `A photorealistic gaming desk setup with a monitor, ${productList} on the desk. Preserve each product's exact shape and proportions. Lighting style: ${vibePrompt}. Professional desk photography, 4K, ultra detailed. Only tech peripherals on the desk.`;
}

export function buildFluxEditPrompt(vibeId: string, productIds: string[]): string {
  const { productList, vibePrompt } = resolveParts(vibeId, productIds);

  return `image 1 is a 3D desk render with ${productList}. Keep every product exactly as positioned — do NOT alter any product's design, color, shape or proportions. Change ONLY the lighting and wall: ${vibePrompt}. Make it photorealistic, 4K.`;
}

export function buildFluxControlNetPrompt(vibeId: string, productIds: string[]): string {
  const { productList, vibePrompt } = resolveParts(vibeId, productIds);

  return `A photorealistic desk setup photograph with a monitor, ${productList} neatly arranged on the desk. Preserve each product's exact shape and proportions — square mousepads must stay square, rectangular ones must stay rectangular. Lighting style: ${vibePrompt}. Professional desk photography, 4K quality, ultra detailed. Only tech peripherals on the desk.`;
}

export function buildPromptForPipeline(
  pipeline: PipelineId,
  vibeId: string,
  productIds: string[],
): string {
  switch (pipeline) {
    case 'flux-edit':
      return buildFluxEditPrompt(vibeId, productIds);
    case 'flux-controlnet':
      return buildFluxControlNetPrompt(vibeId, productIds);
    default:
      return buildPrompt(vibeId, productIds);
  }
}
