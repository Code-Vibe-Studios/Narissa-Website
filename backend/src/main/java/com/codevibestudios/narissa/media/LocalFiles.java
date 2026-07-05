package com.codevibestudios.narissa.media;

import com.codevibestudios.narissa.artwork.domain.Artwork;
import com.codevibestudios.narissa.artwork.domain.ArtworkMediaType;
import jakarta.annotation.PostConstruct;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Component;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.StandardCopyOption;
import java.util.Locale;
import java.util.UUID;

@Component
public class LocalFiles {
    private final Path root;

    public LocalFiles(@Value("${narissa.storage.root-directory}") String rootDirectory) {
        root = Path.of(rootDirectory).toAbsolutePath().normalize();
    }

    @PostConstruct
    void initialize() throws IOException { Files.createDirectories(root); }

    public StoredMedia save(Artwork artwork, MultipartFile file) {
        if (file.isEmpty()) throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Media file is required");
        String contentType = file.getContentType();
        if (contentType == null || !(contentType.startsWith("image/") || contentType.startsWith("video/"))) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Only image and video files are accepted");
        }
        String extension = extensionOf(file.getOriginalFilename());
        if (extension == null) extension = contentType.startsWith("image/") ? "jpg" : "mp4";
        ArtworkMediaType type = contentType.startsWith("video/") ? ArtworkMediaType.VIDEO : ArtworkMediaType.IMAGE;
        String key = "artworks/" + artwork.getId() + "/" + UUID.randomUUID() + "." + extension;
        Path target = root.resolve(key).normalize();
        if (!target.startsWith(root)) throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Invalid media path");
        try {
            Files.createDirectories(target.getParent());
            Files.copy(file.getInputStream(), target, StandardCopyOption.REPLACE_EXISTING);
        } catch (IOException exception) {
            throw new ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR, "Could not save media file", exception);
        }
        return new StoredMedia(key, type);
    }

    public Path resolve(String key) {
        Path target = root.resolve(key).normalize();
        if (!target.startsWith(root) || !Files.isRegularFile(target)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Media file not found");
        }
        return target;
    }

    private String extensionOf(String filename) {
        if (filename == null) return null;
        int index = filename.lastIndexOf('.');
        if (index < 0 || index == filename.length() - 1) return null;
        return filename.substring(index + 1).toLowerCase(Locale.ROOT).replaceAll("[^a-z0-9]", "");
    }

    public record StoredMedia(String key, ArtworkMediaType type) { }
}
