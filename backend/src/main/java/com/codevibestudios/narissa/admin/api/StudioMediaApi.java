package com.codevibestudios.narissa.admin.api;

import com.codevibestudios.narissa.admin.ArtistArtworkService;
import com.codevibestudios.narissa.artwork.api.ArtworkDetailResponse;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/v1/admin/artworks")
public class StudioMediaApi {
    private final ArtistArtworkService artworks;
    public StudioMediaApi(ArtistArtworkService artworks) { this.artworks = artworks; }

    @PostMapping(path = "/{slug}/media", consumes = "multipart/form-data")
    public ArtworkDetailResponse save(@PathVariable String slug, @RequestParam MultipartFile file, @RequestParam(required = false) String altText, @RequestParam(defaultValue = "0") int sortOrder, @RequestParam(defaultValue = "false") boolean primaryMedia) {
        return artworks.addMedia(slug, file, altText, sortOrder, primaryMedia);
    }
}
