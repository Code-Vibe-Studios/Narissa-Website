package com.codevibestudios.narissa.admin.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "admin_sessions")
public class AdminSession {
    @Id
    @Column(length = 36)
    private String id;
    protected AdminSession() { }
}
