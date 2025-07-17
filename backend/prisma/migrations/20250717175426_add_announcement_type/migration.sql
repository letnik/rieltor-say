-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_property_announcements" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "property_id" INTEGER NOT NULL,
    "agent_id" INTEGER,
    "agency_id" INTEGER,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "type" TEXT NOT NULL DEFAULT 'sale',
    "price" REAL NOT NULL,
    "currency_id" INTEGER NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'active',
    "show_start" DATETIME,
    "show_end" DATETIME,
    "available_days" TEXT,
    "available_hours" TEXT,
    "main_photo_id" INTEGER,
    "views_count" INTEGER NOT NULL DEFAULT 0,
    "favorites_count" INTEGER NOT NULL DEFAULT 0,
    "comments_count" INTEGER NOT NULL DEFAULT 0,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME NOT NULL,
    "deleted_at" DATETIME,
    CONSTRAINT "property_announcements_property_id_fkey" FOREIGN KEY ("property_id") REFERENCES "properties" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "property_announcements_agent_id_fkey" FOREIGN KEY ("agent_id") REFERENCES "users" ("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "property_announcements_agency_id_fkey" FOREIGN KEY ("agency_id") REFERENCES "agencies" ("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "property_announcements_currency_id_fkey" FOREIGN KEY ("currency_id") REFERENCES "currencies" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_property_announcements" ("agency_id", "agent_id", "available_days", "available_hours", "comments_count", "created_at", "currency_id", "deleted_at", "description", "favorites_count", "id", "main_photo_id", "price", "property_id", "show_end", "show_start", "status", "title", "updated_at", "views_count") SELECT "agency_id", "agent_id", "available_days", "available_hours", "comments_count", "created_at", "currency_id", "deleted_at", "description", "favorites_count", "id", "main_photo_id", "price", "property_id", "show_end", "show_start", "status", "title", "updated_at", "views_count" FROM "property_announcements";
DROP TABLE "property_announcements";
ALTER TABLE "new_property_announcements" RENAME TO "property_announcements";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
