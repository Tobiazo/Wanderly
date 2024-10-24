/*
  Warnings:

  - You are about to alter the column `image` on the `City` table. The data in that column could be lost. The data in that column will be cast from `String` to `Binary`.
  - Made the column `image` on table `City` required. This step will fail if there are existing NULL values in that column.

*/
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
INSERT INTO "new_City" ("countryId", "description", "image", "inhabitants", "latitude", "longitude", "name") SELECT "countryId", "description", "image", "inhabitants", "latitude", "longitude", "name" FROM "City";
DROP TABLE "City";
ALTER TABLE "new_City" RENAME TO "City";
CREATE UNIQUE INDEX "City_name_key" ON "City"("name");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
