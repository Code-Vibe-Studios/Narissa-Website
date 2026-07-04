package com.codevibestudios.narissa.artwork.api;

import com.codevibestudios.narissa.artwork.domain.ArtworkMedia;

public record ArtworkMediaResponse(
        String type,
        String storageKey,
        String altText,
        int sortOrder,
        boolean primary
) {
    public static ArtworkMediaResponse from(ArtworkMedia media) {
        return new ArtworkMediaResponse(
                media.getMediaType().name(),
                media.getStorageKey(),
                media.getAltText(),
                media.getSortOrder(),
                media.isPrimaryMedia()
        );
    }
}
