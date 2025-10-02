package com.example.testopen.user.controller;

import com.example.testopen.user.entities.User;
import com.example.testopen.user.services.UserService;
import com.example.testopen.user.userDTO.LoginRequestDTO;
import com.example.testopen.user.userDTO.UserRequestDTO;
import com.example.testopen.user.userDTO.UserResponseDTO;
import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserService userService;
    private final ModelMapper modelMapper;

    @Autowired
    public UserController(UserService userService, ModelMapper modelMapper) {
        this.userService = userService;
        this.modelMapper = modelMapper;
    }

    @PostMapping("/register")
    public UserResponseDTO register(@RequestBody UserRequestDTO dto) {
        User user = modelMapper.map(dto, User.class);
        User saved = userService.registerUser(user);
        return modelMapper.map(saved, UserResponseDTO.class);
    }

    @PostMapping("/login")
    public Boolean login(@RequestBody LoginRequestDTO dto) {
        return userService.authenticateUser(dto.getEmail(), dto.getPassword());
    }

    @GetMapping("/{id}")
    public UserResponseDTO getById(@PathVariable Integer id) {
        User user = userService.getUserById(id);
        return modelMapper.map(user, UserResponseDTO.class);
    }

    @GetMapping
    public List<UserResponseDTO> getAll() {
        return userService.getAllUsers()
                .stream()
                .map(u -> modelMapper.map(u, UserResponseDTO.class))
                .toList();
    }

    @PutMapping("/{id}")
    public UserResponseDTO update(@PathVariable Integer id, @RequestBody UserRequestDTO dto) {
        User user = modelMapper.map(dto, User.class);
        User updated = userService.updateUser(id, user);
        return modelMapper.map(updated, UserResponseDTO.class);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Integer id) {
        userService.deleteUser(id);
    }

    @PutMapping("/{id}/lock")
    public UserResponseDTO lock(@PathVariable Integer id) {
        User locked = userService.lockUser(id);
        return modelMapper.map(locked, UserResponseDTO.class);
    }

    @PutMapping("/{id}/unlock")
    public UserResponseDTO unlock(@PathVariable Integer id) {
        User unlocked = userService.unlockUser(id);
        return modelMapper.map(unlocked, UserResponseDTO.class);
    }

    @GetMapping("/count")
    public long count() {
        return userService.countUsers();
    }
}
