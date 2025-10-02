package com.example.testopen.user.services;

import com.example.testopen.user.entities.User;
import com.example.testopen.user.repositories.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;

import java.util.List;
import java.util.Optional;

@Service
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Autowired
    public UserServiceImpl(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public User createUser(User user) {
        user.setPassword(passwordEncoder.encode(user.getPassword()));
        return userRepository.save(user);
    }

    @Override
    public User getUserById(Integer id) {
        return userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found with id: " + id));
    }

    @Override
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    @Override
    public User updateUser(Integer id, User user) {
        User existing = getUserById(id);
        existing.setName(user.getName());
        existing.setEmail(user.getEmail());
        if (user.getPassword() != null && !user.getPassword().isEmpty()) {
            existing.setPassword(passwordEncoder.encode(user.getPassword()));
        }
        return userRepository.save(existing);
    }

    @Override
    public void deleteUser(Integer id) {
        userRepository.deleteById(id);
    }

    @Override
    public Optional<User> getUserByEmail(String email) {
        return userRepository.findByEmail(email);
    }

    @Override
    public List<User> searchUsersByName(String name) {
        return userRepository.findByNameContainingIgnoreCase(name);
    }

    @Override
    public boolean existsByEmail(String email) {
        return userRepository.existsByEmail(email);
    }

    @Override
    public User registerUser(User user) {
        if (existsByEmail(user.getEmail())) {
            throw new RuntimeException("Email already in use");
        }
        user.setPassword(passwordEncoder.encode(user.getPassword()));
        return userRepository.save(user);
    }

    @Override
    public boolean authenticateUser(String email, String rawPassword) {
        Optional<User> userOpt = userRepository.findByEmail(email);
        return userOpt.filter(user -> passwordEncoder.matches(rawPassword, user.getPassword())).isPresent();
    }

    @Override
    public void changePassword(Integer userId, String oldPassword, String newPassword) {
        User user = getUserById(userId);
        if (!passwordEncoder.matches(oldPassword, user.getPassword())) {
            throw new RuntimeException("Old password is incorrect");
        }
        user.setPassword(passwordEncoder.encode(newPassword));
        userRepository.save(user);
    }

    @Override
    public void resetPassword(String email) {
        User user = getUserByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found with email: " + email));
        String tempPassword = "123456";
        user.setPassword(passwordEncoder.encode(tempPassword));
        userRepository.save(user);
    }

    @Override
    public User updateEmail(Integer userId, String newEmail) {
        User user = getUserById(userId);
        user.setEmail(newEmail);
        return userRepository.save(user);
    }

    @Override
    public User updateName(Integer userId, String newName) {
        User user = getUserById(userId);
        user.setName(newName);
        return userRepository.save(user);
    }

    @Override
    public User lockUser(Integer userId) {
        User user = getUserById(userId);
        user.setLocked(true);
        return userRepository.save(user);
    }

    @Override
    public User unlockUser(Integer userId) {
        User user = getUserById(userId);
        user.setLocked(false);
        return userRepository.save(user);
    }

    @Override
    public boolean isLocked(Integer userId) {
        return getUserById(userId).isLocked();
    }

    @Override
    public long countUsers() {
        return userRepository.count();
    }

    @Override
    public List<User> getUsersPaged(int page, int size) {
        return userRepository.findAll(PageRequest.of(page, size)).getContent();
    }

    @Override
    public List<User> getUsersSorted(String field) {
        return userRepository.findAll(Sort.by(Sort.Direction.ASC, field));
    }
}
