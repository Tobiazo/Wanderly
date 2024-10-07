/*
  Warnings:

  - You are about to drop the column `longtitude` on the `City` table. All the data in the column will be lost.
  - Added the required column `countryId` to the `City` table without a default value. This is not possible if the table is not empty.
  - Added the required column `description` to the `City` table without a default value. This is not possible if the table is not empty.
  - Added the required column `image` to the `City` table without a default value. This is not possible if the table is not empty.
  - Added the required column `longitude` to the `City` table without a default value. This is not possible if the table is not empty.

*/
-- CreateTable
CREATE TABLE "Country" (
    "name" TEXT NOT NULL PRIMARY KEY,
    "continentId" TEXT NOT NULL,
    CONSTRAINT "Country_continentId_fkey" FOREIGN KEY ("continentId") REFERENCES "Continent" ("name") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Continent" (
    "name" TEXT NOT NULL PRIMARY KEY
);

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_City" (
    "name" TEXT NOT NULL PRIMARY KEY,
    "latitude" REAL NOT NULL,
    "longitude" REAL NOT NULL,
    "inhabitants" INTEGER NOT NULL,
    "description" TEXT NOT NULL,
    "image" BLOB NOT NULL,
    "countryId" TEXT NOT NULL,
    CONSTRAINT "City_countryId_fkey" FOREIGN KEY ("countryId") REFERENCES "Country" ("name") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_City" ("inhabitants", "latitude", "name") SELECT "inhabitants", "latitude", "name" FROM "City";
DROP TABLE "City";
ALTER TABLE "new_City" RENAME TO "City";
CREATE UNIQUE INDEX "City_name_key" ON "City"("name");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;

-- CreateIndex
CREATE UNIQUE INDEX "Country_name_key" ON "Country"("name");

-- CreateIndex
CREATE UNIQUE INDEX "Continent_name_key" ON "Continent"("name");
