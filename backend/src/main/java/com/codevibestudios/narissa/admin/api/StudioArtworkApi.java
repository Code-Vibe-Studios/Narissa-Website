package com.codevibestudios.narissa.admin.api;

import com.codevibestudios.narissa.admin.ArtistArtworkService;
import com.codevibestudios.narissa.artwork.api.ArtworkDetailResponse;
import com.codevibestudios.narissa.artwork.api.ArtworkSummaryResponse;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/v1/admin/artworks")
public class StudioArtworkApi {
    private final ArtistArtworkService service;
    public StudioArtworkApi(ArtistArtworkService service) { this.service = service; }
    @GetMapping public List<ArtworkSummaryResponse> list() { return service.list(); }
    @GetMapping("/{slug}") public ArtworkDetailResponse get(@PathVariable String slug) { return service.get(slug); }
    @PostMapping @ResponseStatus(HttpStatus.CREATED) public ArtworkDetailResponse create(@Valid @RequestBody ManagedArtworkRequest request) { return service.create(request); }
    @PutMapping("/{slug}") public ArtworkDetailResponse update(@PathVariable String slug, @Valid @RequestBody ManagedArtworkRequest request) { return service.update(slug, request); }
}
