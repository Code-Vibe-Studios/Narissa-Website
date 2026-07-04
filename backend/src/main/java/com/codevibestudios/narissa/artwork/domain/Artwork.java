package com.codevibestudios.narissa.artwork.domain;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "artworks")
public class Artwork {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 160)
    private String slug;

    @Column(nullable = false, length = 200)
    private String title;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 40)
    private ArtworkCategory category;

    @Column(nullable = false, length = 160)
    private String medium;

    @Column(length = 160)
    private String substrate;

    @Column(name = "display_size", length = 100)
    private String displaySize;

    @Column(name = "year_created")
    private Integer yearCreated;

    @Column(name = "price_inr", nullable = false, precision = 12, scale = 2)
    private BigDecimal priceInr;

    @Column(name = "print_available", nullable = false)
    private boolean printAvailable;

    @Column(name = "print_edition_limit")
    private Integer printEditionLimit;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 40)
    private ArtworkAvailability availability;

    @Column(nullable = false)
    private boolean featured;

    @Column(name = "seo_title", length = 160)
    private String seoTitle;

    @Column(name = "seo_description", length = 320)
    private String seoDescription;

    @Column(name = "created_at", nullable = false, updatable = false)
    private Instant createdAt;

    @Column(name = "updated_at", nullable = false)
    private Instant updatedAt;

    @OneToMany(mappedBy = "artwork", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.LAZY)
    private List<ArtworkMedia> media = new ArrayList<>();

    protected Artwork() {
    }

    public Long getId() { return id; }
    public String getSlug() { return slug; }
    public String getTitle() { return title; }
    public String getDescription() { return description; }
    public ArtworkCategory getCategory() { return category; }
    public String getMedium() { return medium; }
    public String getSubstrate() { return substrate; }
    public String getDisplaySize() { return displaySize; }
    public Integer getYearCreated() { return yearCreated; }
    public BigDecimal getPriceInr() { return priceInr; }
    public boolean isPrintAvailable() { return printAvailable; }
    public Integer getPrintEditionLimit() { return printEditionLimit; }
    public ArtworkAvailability getAvailability() { return availability; }
    public boolean isFeatured() { return featured; }
    public String getSeoTitle() { return seoTitle; }
    public String getSeoDescription() { return seoDescription; }
    public Instant getCreatedAt() { return createdAt; }
    public Instant getUpdatedAt() { return updatedAt; }
    public List<ArtworkMedia> getMedia() { return media; }
}
