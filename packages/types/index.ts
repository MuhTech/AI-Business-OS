/**
 * Shared types between apps/web and apps/api.
 * Source of truth for shapes: docs/10-Database-Design.md and docs/11-API-Documentation.md.
 * Keep in sync with packages/db/prisma/schema.prisma — do not let these drift independently.
 */

export type SubscriptionTier = "basic" | "pro" | "business";

export interface Business {
  id: string;
  name: string;
  category: string | null;
  country: string;
  currency: string;
  whatsappNumber: string | null;
  subscriptionTier: SubscriptionTier;
  aiMessageQuota: number;
  aiMessagesUsedThisPeriod: number;
  createdAt: string;
  updatedAt: string;
}

export interface UpdateBusinessInput {
  name?: string;
  category?: string;
  currency?: string;
  whatsappNumber?: string;
}

export interface Product {
  id: string;
  businessId: string;
  name: string;
  sku: string | null;
  price: string; // decimal as string — see docs/11-API-Documentation.md §2 (money fields are strings)
  costPrice: string | null;
  stockQuantity: number;
  lowStockThreshold: number;
  imageUrl: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreateProductInput {
  name: string;
  sku?: string;
  price: string;
  costPrice?: string;
  lowStockThreshold?: number;
}

export interface ApiErrorBody {
  error: {
    code: string;
    message: string;
  };
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: {
    page: number;
    pageSize: number;
    total: number;
  };
}
