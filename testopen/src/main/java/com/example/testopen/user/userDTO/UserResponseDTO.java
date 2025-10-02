package com.example.testopen.user.userDTO;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.persistence.Version;
import jakarta.validation.constraints.NotNull;

@Schema(description = "Class representing the format data response for the user")
public class UserResponseDTO {

    @NotNull
    @Schema(description = "user id", example = "132")
    Integer id;

    @NotNull
    @Schema(description = "user name", example = "Tongo Boris")
    String name;

    @NotNull
    @Schema(description = "user email", example = "john@gmail.com")
    String email;

    @Version
    @Schema(description = "user lock", example = "1")
    Integer lock;

    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public Integer getLock() {
        return lock;
    }

    public void setLock(Integer lock) {
        this.lock = lock;
    }
}
