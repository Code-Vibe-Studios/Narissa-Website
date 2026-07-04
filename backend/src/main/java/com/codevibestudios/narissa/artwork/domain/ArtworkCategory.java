package com.codevibestudios.narissa.artwork.domain;

public enum ArtworkCategory {
    PORTRAITS("Portraits"),
    CHARCOAL_ART("Charcoal Art"),
    PAINTINGS("Paintings"),
    PASTEL_ART("Pastel Art"),
    WATERCOLOURS("Watercolours"),
    CRAFTS("Crafts");

    private final String label;

    ArtworkCategory(String label) {
        this.label = label;
    }

    public String label() {
        return label;
    }
}
