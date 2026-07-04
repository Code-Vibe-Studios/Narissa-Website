package com.codevibestudios.narissa.artwork.api;

import com.codevibestudios.narissa.artwork.domain.Artwork;

import java.math.BigDecimal;

public record ArtworkSummaryResponse(
        String slug,
        String title,
        String category,
        String medium,
        String size,
        BigDecimal priceInr,
        String availability,
        boolean featured,
        boolean printAvailable,
        String primaryMediaKey
) {
    public static ArtworkSummaryResponse from(Artwork artwork) {
        String primaryMediaKey = artwork.getMedia().stream()
                .filter(media -> media.isPrimaryMedia())
                .findFirst()
                .or(() -> artwork.getMedia().stream().findFirst())
                .map(media -> media.getStorageKey())
                .orElse(null);

        return new ArtworkSummaryResponse(
                artwork.getSlug(),
                artwork.getTitle(),
                artwork.getCategory().label(),
                artwork.getMedium(),
                artwork.getDisplaySize(),
                artwork.getPriceInr(),
                artwork.getAvailability().name(),
                artwork.isFeatured(),
                artwork.isPrintAvailable(),
                primaryMediaKey
        );
    }
}
