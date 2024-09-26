-- CreateTable
CREATE TABLE "City" (
    "name" TEXT NOT NULL PRIMARY KEY,
    "latitude" REAL NOT NULL,
    "longtitude" REAL NOT NULL,
    "inhabitants" INTEGER NOT NULL
);

-- CreateIndex
CREATE UNIQUE INDEX "City_name_key" ON "City"("name");
