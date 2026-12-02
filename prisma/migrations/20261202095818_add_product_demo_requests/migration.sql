-- CreateTable
CREATE TABLE "product_demo_requests" (
    "id" TEXT NOT NULL,
    "product" TEXT NOT NULL,
    "fullName" TEXT NOT NULL,
    "workEmail" TEXT NOT NULL,
    "companyName" TEXT,
    "message" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'NEW',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "product_demo_requests_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "product_demo_requests_product_idx" ON "product_demo_requests"("product");

-- CreateIndex
CREATE INDEX "product_demo_requests_createdAt_idx" ON "product_demo_requests"("createdAt");

-- CreateIndex
CREATE INDEX "product_demo_requests_status_idx" ON "product_demo_requests"("status");
