export interface AuthResponse {
  accessToken: string;
  user: {
    id: string;
    email: string;
  };
}

export interface TaskResult {
  id: string;
  imageUrl: string;
  sortOrder: number;
}

export interface GenerationTask {
  id: string;
  status: "queued" | "processing" | "succeeded" | "failed";
  gender: string;
  ethnicityStyle: string;
  shotType: string;
  visualStyle: string;
  productImageUrl: string;
  sceneImageUrl: string;
  errorMessage?: string | null;
  createdAt: string;
  results: TaskResult[];
}
