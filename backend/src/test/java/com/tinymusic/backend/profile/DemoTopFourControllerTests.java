package com.tinymusic.backend.profile;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest;
import org.springframework.http.MediaType;
import org.springframework.test.json.JsonCompareMode;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(DemoTopFourController.class)
class DemoTopFourControllerTests {

    private final MockMvc mvc;

    @Autowired
    DemoTopFourControllerTests(MockMvc mvc) {
        this.mvc = mvc;
    }

    @Test
    void returnsJohnDoesFourAlbumsInOrder() throws Exception {
        mvc.perform(get("/api/profiles/john-doe/top-4").accept(MediaType.APPLICATION_JSON))
            .andExpect(status().isOk())
            .andExpect(content().contentTypeCompatibleWith(MediaType.APPLICATION_JSON))
            .andExpect(content().json("""
                [
                  {"id":"heaven-or-las-vegas","title":"Heaven or Las Vegas","artist":"Cocteau Twins"},
                  {"id":"dynamo","title":"Dynamo","artist":"Soda Stereo"},
                  {"id":"loveless","title":"Loveless","artist":"My Bloody Valentine"},
                  {"id":"bloom","title":"Bloom","artist":"Beach House"}
                ]
                """, JsonCompareMode.STRICT));
    }
}
