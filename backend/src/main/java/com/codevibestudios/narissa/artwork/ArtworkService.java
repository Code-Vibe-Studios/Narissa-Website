package com.codevibestudios.narissa.artwork;

import com.codevibestudios.narissa.artwork.api.ArtworkDetailResponse;
import com.codevibestudios.narissa.artwork.api.ArtworkSummaryResponse;
import com.codevibestudios.narissa.artwork.domain.ArtworkAvailability;
import com.codevibestudios.narissa.artwork.domain.ArtworkCategory;
import com.codevibestudios.narissa.artwork.repository.ArtworkRepository;
import com.codevibestudios.narissa.common.exception.ResourceNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional(readOnly = true)
public class ArtworkService {

    private final ArtworkRepository artworkRepository;

    public ArtworkService(ArtworkRepository artworkRepository) {
        this.artworkRepository = artworkRepository;
    }

    public List<ArtworkSummaryResponse> findPublicArtworks(
            ArtworkCategory category,
            ArtworkAvailability availability
    ) {
        return artworkRepository.findPublicArtworks(
                        ArtworkAvailability.ARCHIVED,
                        category,
                        availability
                )
                .stream()
                .map(ArtworkSummaryResponse::from)
                .toList();
    }

    public ArtworkDetailResponse findPublicArtwork(String slug) {
        return artworkRepository.findBySlugAndAvailabilityNot(slug, ArtworkAvailability.ARCHIVED)
                .map(ArtworkDetailResponse::from)
                .orElseThrow(() -> new ResourceNotFoundException("Artwork not found: " + slug));
    }
}
