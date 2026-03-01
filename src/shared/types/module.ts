export interface ModuleProps {
  onComplete?: (result: { imageUrl: string; metadata: Record<string, unknown> }) => void;
  onBack?: () => void;
}
