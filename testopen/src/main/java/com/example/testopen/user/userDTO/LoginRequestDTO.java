package com.example.testopen.user.userDTO;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;

@Schema(description = "Class representing the format data request to login user")
public class LoginRequestDTO {

    @NotNull
    @Schema(description = "user email", example = "john@gmail.com")
    String email;

    @NotNull
    @Schema(description = "user password", example = "2324jfgth")
    String password;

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
}
