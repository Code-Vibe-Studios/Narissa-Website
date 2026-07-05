package com.codevibestudios.narissa.admin.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "admin_otp_challenges")
public class AdminOtpChallenge {

    @Id
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "admin_user_id", nullable = false)
    private AdminUser adminUser;

    @Column(name = "code_hash", nullable = false, length = 100)
    private String codeHash;

    @Column(name = "expires_at", nullable = false)
    private Instant expiresAt;

    @Column(name = "remaining_attempts", nullable = false)
    private int remainingAttempts;

    @Column(name = "consumed_at")
    private Instant consumedAt;

    @Column(name = "created_at", nullable = false, updatable = false)
    private Instant createdAt;

    protected AdminOtpChallenge() {
    }

    public static AdminOtpChallenge create(AdminUser user, String codeHash, Instant expiresAt) {
        AdminOtpChallenge challenge = new AdminOtpChallenge();
        challenge.id = UUID.randomUUID();
        challenge.adminUser = user;
        challenge.codeHash = codeHash;
        challenge.expiresAt = expiresAt;
        challenge.remainingAttempts = 5;
        challenge.createdAt = Instant.now();
        return challenge;
    }

    public boolean canAttemptAt(Instant now) {
        return consumedAt == null && remainingAttempts > 0 && expiresAt.isAfter(now);
    }

    public boolean matches(String code, org.springframework.security.crypto.password.PasswordEncoder encoder) {
        remainingAttempts--;
        return encoder.matches(code, codeHash);
    }

    public void consume(Instant now) {
        consumedAt = now;
    }

    public UUID getId() { return id; }
    public AdminUser getAdminUser() { return adminUser; }
}
