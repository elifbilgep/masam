export type PipelineId = 'flux-edit' | 'flux-controlnet';

export interface PipelineOptions {
  removeBackground?: boolean;
  strength?: number;
  conditioningScale?: number;
  numInferenceSteps?: number;
  guidanceScale?: number;
}

export const PIPELINE_DEFAULTS: Record<PipelineId, PipelineOptions> = {
  'flux-edit': {
    strength: 0.75,
    numInferenceSteps: 40,
    guidanceScale: 3.5,
  },
  'flux-controlnet': {
    strength: 0.75,
    conditioningScale: 0.7,
    numInferenceSteps: 40,
    guidanceScale: 3.5,
  },
};

export const pipelines = [
  {
    id: 'flux-edit' as PipelineId,
    name: 'FLUX Edit',
    description: 'Referans görüntüyü doğal dille dönüştürür, ürün kimliğini en iyi korur',
    modelId: 'fal-ai/flux-2-pro/edit',
  },
  {
    id: 'flux-controlnet' as PipelineId,
    name: 'FLUX ControlNet',
    description: 'Derinlik haritası ile ürün pozisyonlarını birebir korur',
    modelId: 'fal-ai/flux-general/image-to-image',
  },
] as const;
