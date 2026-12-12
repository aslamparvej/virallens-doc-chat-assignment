import { apiRequest } from "@/lib/api";

export interface DocumentVersion {
  version: number;
  originalName: string;
  size: number;
  pageCount: number;
  uploadedAt: string;
}

export interface UserDocument {
  _id: string;
  title: string;
  status: "pending" | "processing" | "completed" | "failed";
  currentVersion: number;
  versions: DocumentVersion[];
  createdAt: string;
  updatedAt: string;
}

interface DocumentListResponse {
  documents: UserDocument[];
}

interface SingleDocumentResponse {
  document: UserDocument;
}

interface UploadResponse {
  document: {
    id: string;
    title: string;
    status: string;
    pageCount: number;
    version: number;
  };
}

export const documentService = {
  async getDocuments(search = "") {
    const query = new URLSearchParams();

    if (search) query.set("search", search);

    const result = await apiRequest<DocumentListResponse>(
      `/documents?${query.toString()}`
    );

    return result.data!.documents;
  },

  async uploadDocument(file: File) {
    const formData = new FormData();
    formData.append("file", file);

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/documents`,
      {
        method: "POST",
        credentials: "include",
        body: formData,
      }
    );

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Upload failed");
    }

    return result as {
      success: boolean;
      data: UploadResponse;
    };
  },

  async replaceDocument(id: string, file: File) {
    const formData = new FormData();
    formData.append("file", file);

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/documents/${id}`,
      {
        method: "PUT",
        credentials: "include",
        body: formData,
      }
    );

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Replacement failed");
    }

    return result;
  },

  async getDocument(id: string) {
    const result = await apiRequest<SingleDocumentResponse>(
      `/documents/${id}`
    );

    return result.data!.document;
  },

  async deleteDocument(id: string) {
    return apiRequest(`/documents/${id}`, {
      method: "DELETE",
    });
  },
};
