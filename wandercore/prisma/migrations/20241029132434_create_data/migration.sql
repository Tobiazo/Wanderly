-- CreateTable
CREATE TABLE "City" (
    "name" TEXT NOT NULL PRIMARY KEY,
    "latitude" REAL NOT NULL,
    "longitude" REAL NOT NULL,
    "inhabitants" INTEGER NOT NULL,
    "description" TEXT NOT NULL,
    "image" TEXT,
    "countryId" TEXT NOT NULL,
    CONSTRAINT "City_countryId_fkey" FOREIGN KEY ("countryId") REFERENCES "Country" ("name") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Country" (
    "name" TEXT NOT NULL PRIMARY KEY,
    "isocode" TEXT NOT NULL,
    "continentId" TEXT NOT NULL,
    CONSTRAINT "Country_continentId_fkey" FOREIGN KEY ("continentId") REFERENCES "Continent" ("name") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Continent" (
    "name" TEXT NOT NULL PRIMARY KEY
);

-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "username" TEXT NOT NULL,
    "password_hash" TEXT NOT NULL
);

-- CreateTable
CREATE TABLE "Session" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "userId" TEXT NOT NULL,
    "expiresAt" DATETIME NOT NULL,
    CONSTRAINT "Session_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "_visitedCity" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,
    CONSTRAINT "_visitedCity_A_fkey" FOREIGN KEY ("A") REFERENCES "City" ("name") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "_visitedCity_B_fkey" FOREIGN KEY ("B") REFERENCES "User" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "_wantToVisitCity" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,
    CONSTRAINT "_wantToVisitCity_A_fkey" FOREIGN KEY ("A") REFERENCES "City" ("name") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "_wantToVisitCity_B_fkey" FOREIGN KEY ("B") REFERENCES "User" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX "City_name_key" ON "City"("name");

-- CreateIndex
CREATE UNIQUE INDEX "Country_name_key" ON "Country"("name");

-- CreateIndex
CREATE UNIQUE INDEX "Continent_name_key" ON "Continent"("name");

-- CreateIndex
CREATE UNIQUE INDEX "User_username_key" ON "User"("username");

-- CreateIndex
CREATE UNIQUE INDEX "_visitedCity_AB_unique" ON "_visitedCity"("A", "B");

-- CreateIndex
CREATE INDEX "_visitedCity_B_index" ON "_visitedCity"("B");

-- CreateIndex
CREATE UNIQUE INDEX "_wantToVisitCity_AB_unique" ON "_wantToVisitCity"("A", "B");

-- CreateIndex
CREATE INDEX "_wantToVisitCity_B_index" ON "_wantToVisitCity"("B");
