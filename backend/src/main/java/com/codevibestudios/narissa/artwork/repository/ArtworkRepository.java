package com.codevibestudios.narissa.artwork.repository;

import com.codevibestudios.narissa.artwork.domain.Artwork;
import com.codevibestudios.narissa.artwork.domain.ArtworkAvailability;
import com.codevibestudios.narissa.artwork.domain.ArtworkCategory;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface ArtworkRepository extends JpaRepository<Artwork, Long> {

    @Query("""
        select artwork from Artwork artwork
        where artwork.availability <> :archived
          and (:category is null or artwork.category = :category)
          and (:availability is null or artwork.availability = :availability)
        order by artwork.featured desc, artwork.createdAt desc
        """)
    List<Artwork> findPublicArtworks(
            @Param("archived") ArtworkAvailability archived,
            @Param("category") ArtworkCategory category,
            @Param("availability") ArtworkAvailability availability
    );

    Optional<Artwork> findBySlugAndAvailabilityNot(String slug, ArtworkAvailability availability);
}
