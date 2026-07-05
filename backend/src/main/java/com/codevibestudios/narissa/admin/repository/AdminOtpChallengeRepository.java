package com.codevibestudios.narissa.admin.repository;

import com.codevibestudios.narissa.admin.domain.AdminOtpChallenge;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface AdminOtpChallengeRepository extends JpaRepository<AdminOtpChallenge, UUID> {
}
