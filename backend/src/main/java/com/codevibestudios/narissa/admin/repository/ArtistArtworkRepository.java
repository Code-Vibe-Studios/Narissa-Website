package com.codevibestudios.narissa.admin.repository;

import com.codevibestudios.narissa.artwork.domain.Artwork;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface ArtistArtworkRepository extends JpaRepository<Artwork, Long> {
    Optional<Artwork> findBySlug(String slug);
}
