package com.codevibestudios.narissa.common.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.provisioning.InMemoryUserDetailsManager;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;

@Configuration
@EnableWebSecurity
public class SecurityConfig {
    @Bean PasswordEncoder passwordEncoder() { return new BCryptPasswordEncoder(); }
    @Bean UserDetailsService artistUserDetails(PasswordEncoder encoder) {
        String email = System.getenv().getOrDefault("NARISSA_ARTIST_EMAIL", "narissaartscrafts@gmail.com");
        String secret = System.getenv("NARISSA_ARTIST_SECRET");
        if (secret == null || secret.isBlank()) return new InMemoryUserDetailsManager();
        return new InMemoryUserDetailsManager(User.withUsername(email).password(encoder.encode(secret)).roles("ARTIST_ADMIN").build());
    }
    @Bean SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        return http.cors(Customizer.withDefaults()).csrf(AbstractHttpConfigurer::disable)
                .sessionManagement(c -> c.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
                .authorizeHttpRequests(c -> c.requestMatchers("/actuator/health", "/api/v1/health", "/api/v1/public/**").permitAll().requestMatchers("/api/v1/admin/**").hasRole("ARTIST_ADMIN").anyRequest().permitAll())
                .httpBasic(Customizer.withDefaults()).formLogin(AbstractHttpConfigurer::disable).build();
    }
}
