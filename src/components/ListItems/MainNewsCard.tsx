import { Image, Pressable, Text, View, StyleSheet, ScrollView } from "react-native";
import { News } from "@/types/types";
import { Link } from "expo-router";
import NewsListItemFooter from "../ListItems/NewsListItemFooter";

type MainNewsCardprops = {
  newsArticles: News[];
}

export default function MainNewsCard({ newsArticles }: MainNewsCardprops) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.container}>
      {newsArticles.map((newsArticle) => (
        <Link key={newsArticle.id} href={`newsArticle/${newsArticle.id}`} asChild>
          <Pressable style={styles.card}>
            <Image
              source={{ uri: newsArticle.image || '' }}
              style={styles.mainImage}
            />
            <View style={styles.textContainer}> 
              <Text style={styles.title}>{newsArticle.title}</Text>
              <NewsListItemFooter publishedDate={newsArticle.created_at} author={newsArticle.author} />
            </View>
          </Pressable>
        </Link>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 10,
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 12,
    marginRight: 18,
    overflow: 'hidden'
  },
  mainImage: {
    width: 300,       // 🔥 Increased width
    height: 210,      // 🔥 Increased height
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12
  },
  textContainer: {
    padding: 12,
    width: 300,       // 🔥 Match image width
  },
  title: {
    fontSize: 20,     // 🔥 Bigger title
    fontWeight: 'bold',
    marginBottom: 18
  }
});
