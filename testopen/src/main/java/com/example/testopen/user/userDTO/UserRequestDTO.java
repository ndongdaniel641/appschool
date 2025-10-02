package com.example.testopen.user.userDTO;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.persistence.Version;
import jakarta.validation.constraints.NotNull;

@Schema(description = "Class representing the format data request for the user")
public class UserRequestDTO {

    @NotNull
    @Schema(description = "user id", example = "132")
    Integer id;

    @NotNull
    @Schema(description = "user name", example = "Tongo Boris")
    String name;

    @NotNull
    @Schema(description = "user email", example = "john@gmail.com")
    String email;

    @NotNull
    @Schema(description = "user password", example = "2324jfgth")
    String password;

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

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public Integer getLock() {
        return lock;
    }

    public void setLock(Integer lock) {
        this.lock = lock;
    }
}
