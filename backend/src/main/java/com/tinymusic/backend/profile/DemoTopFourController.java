package com.tinymusic.backend.profile;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class DemoTopFourController {

    @GetMapping("/api/profiles/john-doe/top-4")
    public List<Album> topFour() {
        return List.of(
            new Album("heaven-or-las-vegas", "Heaven or Las Vegas", "Cocteau Twins"),
            new Album("dynamo", "Dynamo", "Soda Stereo"),
            new Album("loveless", "Loveless", "My Bloody Valentine"),
            new Album("bloom", "Bloom", "Beach House")
        );
    }

    public record Album(String id, String title, String artist) {}
}
