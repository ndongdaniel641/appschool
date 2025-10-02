package com.example.testopen.user.services;

import com.example.testopen.user.entities.User;
import java.util.List;
import java.util.Optional;

public interface UserService {

    User createUser(User user);
    User getUserById(Integer id);
    List<User> getAllUsers();
    User updateUser(Integer id, User user);
    void deleteUser(Integer id);

    Optional<User> getUserByEmail(String email);
    List<User> searchUsersByName(String name);
    boolean existsByEmail(String email);

    User registerUser(User user);
    boolean authenticateUser(String email, String rawPassword);
    void changePassword(Integer userId, String oldPassword, String newPassword);
    void resetPassword(String email);

    User updateEmail(Integer userId, String newEmail);
    User updateName(Integer userId, String newName);

    User lockUser(Integer userId);
    User unlockUser(Integer userId);
    boolean isLocked(Integer userId);

    long countUsers();
    List<User> getUsersPaged(int page, int size);
    List<User> getUsersSorted(String field);
}
