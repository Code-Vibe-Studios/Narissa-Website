package com.codevibestudios.narissa.artwork.domain;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name = "artwork_media")
public class ArtworkMedia {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @ManyToOne(fetch = FetchType.LAZY, optional = false) @JoinColumn(name = "artwork_id", nullable = false) private Artwork artwork;
    @Enumerated(EnumType.STRING) @Column(name = "media_type", nullable = false, length = 20) private ArtworkMediaType mediaType;
    @Column(name = "storage_key", nullable = false, length = 500) private String storageKey;
    @Column(name = "alt_text", length = 240) private String altText;
    @Column(name = "sort_order", nullable = false) private int sortOrder;
    @Column(name = "primary_media", nullable = false) private boolean primaryMedia;
    @Column(name = "created_at", nullable = false, updatable = false) private Instant createdAt;
    protected ArtworkMedia() { }
    public static ArtworkMedia create(Artwork artwork, ArtworkMediaType type, String storageKey, String altText, int sortOrder, boolean primaryMedia) { ArtworkMedia media = new ArtworkMedia(); media.artwork=artwork; media.mediaType=type; media.storageKey=storageKey; media.altText=altText; media.sortOrder=sortOrder; media.primaryMedia=primaryMedia; media.createdAt=Instant.now(); return media; }
    public Long getId(){return id;} public ArtworkMediaType getMediaType(){return mediaType;} public String getStorageKey(){return storageKey;} public String getAltText(){return altText;} public int getSortOrder(){return sortOrder;} public boolean isPrimaryMedia(){return primaryMedia;}
}
