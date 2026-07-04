package com.codevibestudios.narissa.artwork.api;

import com.codevibestudios.narissa.artwork.ArtworkService;
import com.codevibestudios.narissa.artwork.domain.ArtworkAvailability;
import com.codevibestudios.narissa.artwork.domain.ArtworkCategory;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.Arrays;
import java.util.List;

@RestController
@RequestMapping("/api/v1/public")
public class PublicArtworkController {

    private final ArtworkService artworkService;

    public PublicArtworkController(ArtworkService artworkService) {
        this.artworkService = artworkService;
    }

    @GetMapping("/artworks")
    public List<ArtworkSummaryResponse> listArtworks(
            @RequestParam(required = false) ArtworkCategory category,
            @RequestParam(required = false) ArtworkAvailability availability
    ) {
        return artworkService.findPublicArtworks(category, availability);
    }

    @GetMapping("/artworks/{slug}")
    public ArtworkDetailResponse getArtwork(@PathVariable String slug) {
        return artworkService.findPublicArtwork(slug);
    }

    @GetMapping("/artwork-categories")
    public List<ArtworkCategoryResponse> listCategories() {
        return Arrays.stream(ArtworkCategory.values())
                .map(category -> new ArtworkCategoryResponse(category.name(), category.label()))
                .toList();
    }

    public record ArtworkCategoryResponse(String code, String label) {
    }
}
