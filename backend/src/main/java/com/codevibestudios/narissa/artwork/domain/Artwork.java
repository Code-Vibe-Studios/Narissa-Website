package com.codevibestudios.narissa.artwork.domain;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "artworks")
public class Artwork {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(nullable = false, unique = true, length = 160) private String slug;
    @Column(nullable = false, length = 200) private String title;
    @Column(columnDefinition = "TEXT") private String description;
    @Enumerated(EnumType.STRING) @Column(nullable = false, length = 40) private ArtworkCategory category;
    @Column(nullable = false, length = 160) private String medium;
    @Column(length = 160) private String substrate;
    @Column(name = "display_size", length = 100) private String displaySize;
    @Column(name = "year_created") private Integer yearCreated;
    @Column(name = "price_inr", nullable = false, precision = 12, scale = 2) private BigDecimal priceInr;
    @Column(name = "print_available", nullable = false) private boolean printAvailable;
    @Column(name = "print_edition_limit") private Integer printEditionLimit;
    @Enumerated(EnumType.STRING) @Column(nullable = false, length = 40) private ArtworkAvailability availability;
    @Column(nullable = false) private boolean featured;
    @Column(name = "seo_title", length = 160) private String seoTitle;
    @Column(name = "seo_description", length = 320) private String seoDescription;
    @Column(name = "created_at", nullable = false, updatable = false) private Instant createdAt;
    @Column(name = "updated_at", nullable = false) private Instant updatedAt;
    @OneToMany(mappedBy = "artwork", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.LAZY) private List<ArtworkMedia> media = new ArrayList<>();
    protected Artwork() { }
    public static Artwork create(String slug, String title, String description, ArtworkCategory category, String medium, String substrate, String displaySize, Integer yearCreated, BigDecimal priceInr, boolean printAvailable, Integer printEditionLimit, ArtworkAvailability availability, boolean featured, String seoTitle, String seoDescription) { Artwork a = new Artwork(); a.apply(slug,title,description,category,medium,substrate,displaySize,yearCreated,priceInr,printAvailable,printEditionLimit,availability,featured,seoTitle,seoDescription); return a; }
    public void apply(String slug, String title, String description, ArtworkCategory category, String medium, String substrate, String displaySize, Integer yearCreated, BigDecimal priceInr, boolean printAvailable, Integer printEditionLimit, ArtworkAvailability availability, boolean featured, String seoTitle, String seoDescription) { this.slug=slug; this.title=title; this.description=description; this.category=category; this.medium=medium; this.substrate=substrate; this.displaySize=displaySize; this.yearCreated=yearCreated; this.priceInr=priceInr; this.printAvailable=printAvailable; this.printEditionLimit=printEditionLimit; this.availability=availability; this.featured=featured; this.seoTitle=seoTitle; this.seoDescription=seoDescription; }
    @PrePersist void onCreate(){ Instant now=Instant.now(); createdAt=now; updatedAt=now; }
    @PreUpdate void onUpdate(){ updatedAt=Instant.now(); }
    public Long getId(){return id;} public String getSlug(){return slug;} public String getTitle(){return title;} public String getDescription(){return description;} public ArtworkCategory getCategory(){return category;} public String getMedium(){return medium;} public String getSubstrate(){return substrate;} public String getDisplaySize(){return displaySize;} public Integer getYearCreated(){return yearCreated;} public BigDecimal getPriceInr(){return priceInr;} public boolean isPrintAvailable(){return printAvailable;} public Integer getPrintEditionLimit(){return printEditionLimit;} public ArtworkAvailability getAvailability(){return availability;} public boolean isFeatured(){return featured;} public String getSeoTitle(){return seoTitle;} public String getSeoDescription(){return seoDescription;} public Instant getCreatedAt(){return createdAt;} public Instant getUpdatedAt(){return updatedAt;} public List<ArtworkMedia> getMedia(){return media;}
}
