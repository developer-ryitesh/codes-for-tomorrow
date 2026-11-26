export const ContactModel = `
CREATE TABLE IF NOT EXISTS contacts (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,

    user_id BIGINT UNSIGNED NOT NULL,
    person_id BIGINT UNSIGNED NOT NULL,

    conversation_id VARCHAR(50) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_contact_user
        FOREIGN KEY (user_id)
        REFERENCES users(id)
        ON DELETE CASCADE,

    CONSTRAINT fk_contact_person
        FOREIGN KEY (person_id)
        REFERENCES users(id)
        ON DELETE CASCADE,

    UNIQUE KEY unique_contact (user_id, person_id),

    INDEX idx_person_id (person_id)

) ENGINE=InnoDB;
`;
