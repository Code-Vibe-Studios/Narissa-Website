package com.codevibestudios.narissa.admin;

import com.codevibestudios.narissa.admin.api.ManagedArtworkRequest;
import com.codevibestudios.narissa.admin.repository.ArtistArtworkRepository;
import com.codevibestudios.narissa.artwork.api.ArtworkDetailResponse;
import com.codevibestudios.narissa.artwork.api.ArtworkSummaryResponse;
import com.codevibestudios.narissa.artwork.domain.Artwork;
import com.codevibestudios.narissa.artwork.domain.ArtworkMedia;
import com.codevibestudios.narissa.media.LocalFiles;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
@Transactional(readOnly = true)
public class ArtistArtworkService {

    private final ArtistArtworkRepository artworks;
    private final LocalFiles files;

    public ArtistArtworkService(ArtistArtworkRepository artworks, LocalFiles files) {
        this.artworks = artworks;
        this.files = files;
    }

    public List<ArtworkSummaryResponse> list() {
        return artworks.findAll(Sort.by(Sort.Direction.DESC, "updatedAt"))
                .stream().map(ArtworkSummaryResponse::from).toList();
    }

    public ArtworkDetailResponse get(String slug) {
        return ArtworkDetailResponse.from(find(slug));
    }

    @Transactional
    public ArtworkDetailResponse create(ManagedArtworkRequest request) {
        if (artworks.findBySlug(request.slug()).isPresent()) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Artwork slug already exists");
        }
        Artwork artwork = Artwork.create(request.slug(), request.title(), request.description(), request.category(), request.medium(), request.substrate(), request.displaySize(), request.yearCreated(), request.priceInr(), request.printAvailable(), request.printEditionLimit(), request.availability(), request.featured(), request.seoTitle(), request.seoDescription());
        return ArtworkDetailResponse.from(artworks.save(artwork));
    }

    @Transactional
    public ArtworkDetailResponse update(String slug, ManagedArtworkRequest request) {
        Artwork artwork = find(slug);
        if (!slug.equals(request.slug()) && artworks.findBySlug(request.slug()).isPresent()) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Artwork slug already exists");
        }
        artwork.apply(request.slug(), request.title(), request.description(), request.category(), request.medium(), request.substrate(), request.displaySize(), request.yearCreated(), request.priceInr(), request.printAvailable(), request.printEditionLimit(), request.availability(), request.featured(), request.seoTitle(), request.seoDescription());
        return ArtworkDetailResponse.from(artwork);
    }

    @Transactional
    public ArtworkDetailResponse addMedia(String slug, MultipartFile file, String altText, int sortOrder, boolean primaryMedia) {
        Artwork artwork = find(slug);
        LocalFiles.StoredMedia stored = files.save(artwork, file);
        artwork.getMedia().add(ArtworkMedia.create(artwork, stored.type(), stored.key(), altText, sortOrder, primaryMedia));
        return ArtworkDetailResponse.from(artwork);
    }

    private Artwork find(String slug) {
        return artworks.findBySlug(slug).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Artwork not found"));
    }
}
