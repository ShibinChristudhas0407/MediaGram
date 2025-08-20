import {ScrollView} from "react-native";
import {styles} from "@/styles/feed.styles";
import {STORIES} from "@/constants/mock-data";
import Stories from "@/components/Story";

const StoriesSection = () => {
    return (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.storiesContainer}>
            {STORIES.map(story => (
                <Stories key={story.id} story={story}/>
            ))}
        </ScrollView>
    )
}

export default StoriesSection;