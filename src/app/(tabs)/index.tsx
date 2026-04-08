import { Text, View, SectionList } from "react-native";
import news from '@assets/data/homeNews.json';
import NewsListItem from "@/components/ListItems/NewsListItem";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import MainNewsCard from "@/components/ListItems/MainNewsCard";
import TrendingListItem from "@/components/ListItems/TrendingListItem";

const TITLES = {
  TOP_STORIES: 'Top Stories',
  TRENDING: 'Trending',
  FOR_YOU: 'For You',
}

export default function HomeScreen() {
  const date = new Date();
  const insets = useSafeAreaInsets();

  const renderSectionHeader = (title: string) => {
    if (title === TITLES.TOP_STORIES) {
      return (
        <View style={{ gap: 5, marginBottom: 10, marginTop: 10 }}>
          <Text style={{ color: '#0f355bff', fontSize: 25, fontWeight: '800' }}>Top Stories</Text>
          <Text style={{ color: '#af8686ff' }}>Highlights of the day's biggest stories</Text>
        </View>
      )
    }

    if (title === TITLES.TRENDING) {
      return (
        <View style={{ marginBottom: 20, marginTop: 10 }}>
          <Text style={{ color: '#163647a3', fontSize: 25, fontWeight: '800' }}>Trending Stories</Text>
        </View>
      )
    }

    if (title === TITLES.FOR_YOU) {
      return (
        <View style={{ gap: 5, marginBottom: 10, marginTop: 5 }}>
          <Text style={{ color: '#155585ff', fontSize: 25, fontWeight: '800' }}>For You</Text>
          <Text style={{ color: '#644b4b68' }}>Your following channels and authors</Text>
        </View>
      )
    }

    return null;
  };

  return (
    <View style={{ padding: 15, paddingTop: insets.top }}>
      <SectionList
        sections={news}
        renderItem={({ item, index, section }) => {
          switch (section.title) {
            case TITLES.TOP_STORIES:
              // Only render once for the whole section (horizontal scroll)
              return index === 0 ? <MainNewsCard newsArticles={section.data} /> : null;
            case TITLES.TRENDING:
              return <TrendingListItem newsArticle={item} index={index + 1} />;
            case TITLES.FOR_YOU:
              return <NewsListItem newsArticle={item} />;
            default:
              return null;
          }
        }}
        showsVerticalScrollIndicator={false}
        stickySectionHeadersEnabled={false}
        renderSectionHeader={({ section }) => renderSectionHeader(section?.title)}
        ListHeaderComponent={
          <View>
            <Text style={{ fontSize: 27, fontWeight: '800', color: 'grey' }}>
              {date.toLocaleString('default', { month: 'long', day: 'numeric' })}
            </Text>
          </View>
        }
      />
    </View>
  )
}
