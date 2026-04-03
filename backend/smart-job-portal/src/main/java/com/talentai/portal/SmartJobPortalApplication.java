package com.talentai.portal;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.data.mongodb.config.EnableMongoAuditing;

@SpringBootApplication
@EnableMongoAuditing
public class SmartJobPortalApplication {

    public static void main(String[] args) {
        SpringApplication.run(SmartJobPortalApplication.class, args);
    }
}
