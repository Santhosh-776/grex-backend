export const toUserDto = (user) => {
    return {
        id: user.id,
        name: user.name,
        email: user.email,
        profileImage: user.profileImage ?? undefined,
        createdAt: user.createdAt,
    };
};
//# sourceMappingURL=user.dto.js.map