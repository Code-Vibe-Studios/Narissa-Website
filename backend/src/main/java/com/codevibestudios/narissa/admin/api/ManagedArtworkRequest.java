package com.codevibestudios.narissa.admin.api;

import com.codevibestudios.narissa.artwork.domain.ArtworkAvailability;
import com.codevibestudios.narissa.artwork.domain.ArtworkCategory;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

import java.math.BigDecimal;

public record ManagedArtworkRequest(
        @NotBlank @Pattern(regexp = "[a-z0-9]+(?:-[a-z0-9]+)*") @Size(max = 160) String slug,
        @NotBlank @Size(max = 200) String title,
        String description,
        @NotNull ArtworkCategory category,
        @NotBlank @Size(max = 160) String medium,
        @Size(max = 160) String substrate,
        @Size(max = 100) String displaySize,
        Integer yearCreated,
        @NotNull @DecimalMin(value = "0.01") BigDecimal priceInr,
        boolean printAvailable,
        Integer printEditionLimit,
        @NotNull ArtworkAvailability availability,
        boolean featured,
        @Size(max = 160) String seoTitle,
        @Size(max = 320) String seoDescription
) {
}
