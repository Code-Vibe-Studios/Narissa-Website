package com.codevibestudios.narissa.admin.api;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record StudioSetup(
        @Email @NotBlank String email,
        @NotBlank @Size(max = 30) String phone,
        @NotBlank @Size(min = 12, max = 100) String value
) { }
