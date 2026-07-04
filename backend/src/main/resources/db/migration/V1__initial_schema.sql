CREATE TABLE artworks (
    id BIGINT NOT NULL AUTO_INCREMENT,
    slug VARCHAR(160) NOT NULL,
    title VARCHAR(200) NOT NULL,
    description TEXT NULL,
    category VARCHAR(40) NOT NULL,
    medium VARCHAR(160) NOT NULL,
    substrate VARCHAR(160) NULL,
    display_size VARCHAR(100) NULL,
    year_created INT NULL,
    price_inr DECIMAL(12,2) NOT NULL,
    print_available BOOLEAN NOT NULL DEFAULT FALSE,
    print_edition_limit INT NULL,
    availability VARCHAR(40) NOT NULL,
    featured BOOLEAN NOT NULL DEFAULT FALSE,
    seo_title VARCHAR(160) NULL,
    seo_description VARCHAR(320) NULL,
    created_at TIMESTAMP NOT NULL,
    updated_at TIMESTAMP NOT NULL,
    PRIMARY KEY (id),
    CONSTRAINT uk_artworks_slug UNIQUE (slug)
);

CREATE INDEX idx_artworks_public_listing
    ON artworks (availability, category, featured, created_at);

CREATE TABLE artwork_media (
    id BIGINT NOT NULL AUTO_INCREMENT,
    artwork_id BIGINT NOT NULL,
    media_type VARCHAR(20) NOT NULL,
    storage_key VARCHAR(500) NOT NULL,
    alt_text VARCHAR(240) NULL,
    sort_order INT NOT NULL DEFAULT 0,
    primary_media BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMP NOT NULL,
    PRIMARY KEY (id),
    CONSTRAINT fk_artwork_media_artwork
        FOREIGN KEY (artwork_id) REFERENCES artworks(id) ON DELETE CASCADE
);

CREATE INDEX idx_artwork_media_artwork_sort
    ON artwork_media (artwork_id, sort_order);

CREATE TABLE site_settings (
    id BIGINT NOT NULL AUTO_INCREMENT,
    setting_key VARCHAR(120) NOT NULL,
    setting_value TEXT NULL,
    updated_at TIMESTAMP NOT NULL,
    PRIMARY KEY (id),
    CONSTRAINT uk_site_settings_key UNIQUE (setting_key)
);
