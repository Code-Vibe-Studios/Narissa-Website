package com.codevibestudios.narissa.admin.domain;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

import java.util.UUID;

@Entity
@Table(name = "admin_sessions")
public class AdminSession {
    @Id
    private UUID id;

    protected AdminSession() { }
}
