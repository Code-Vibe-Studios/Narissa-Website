package com.codevibestudios.narissa.artwork.api;

import com.codevibestudios.narissa.artwork.domain.Artwork;

import java.math.BigDecimal;
import java.util.List;

public record ArtworkDetailResponse(
        String slug,
        String title,
        String description,
        String category,
        String medium,
        String substrate,
        String size,
        Integer yearCreated,
        BigDecimal priceInr,
        String availability,
        boolean printAvailable,
        Integer printEditionLimit,
        List<ArtworkMediaResponse> media
) {
    public static ArtworkDetailResponse from(Artwork artwork) {
        return new ArtworkDetailResponse(
                artwork.getSlug(),
                artwork.getTitle(),
                artwork.getDescription(),
                artwork.getCategory().label(),
                artwork.getMedium(),
                artwork.getSubstrate(),
                artwork.getDisplaySize(),
                artwork.getYearCreated(),
                artwork.getPriceInr(),
                artwork.getAvailability().name(),
                artwork.isPrintAvailable(),
                artwork.getPrintEditionLimit(),
                artwork.getMedia().stream().map(ArtworkMediaResponse::from).toList()
        );
    }
}
