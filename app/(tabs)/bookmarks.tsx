import Loader from "@/components/Loader";
import { COLORS } from "@/constants/theme";
import { api } from "@/convex/_generated/api";
import { styles } from "@/styles/feed.styles";
import { useQuery } from "convex/react";
import { Image } from "expo-image";
import { View, Text, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Bookmarks = () => {
  const bookmarkedPost = useQuery(api.bookmarks.getBoomarkedPosts);

  if (bookmarkedPost === undefined) return <Loader />;
  if (bookmarkedPost.length === 0) return <NoBookmarksFound />;
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Bookmarks</Text>
      </View>
      {/* POSTS */}
      <ScrollView
      contentContainerStyle={{
        padding : 8,
        flexDirection : "row",
        flexWrap : "wrap",
        gap : 5
      }}
      >
        {bookmarkedPost.map(post=>(
          <View key={post?._id} style={{
            width : "32%",
            padding : 1,
            
          }}>
            <Image
            source={post?.imageUrl}
            style = {{width : "100%", aspectRatio  :1, borderRadius : 4}}
            contentFit = "cover"
            transition={200}
            cachePolicy="memory-disk"
            />

          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

export default Bookmarks;

const NoBookmarksFound = () => {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: COLORS.background,
      }}
    >
      <Text style={{ color: COLORS.primary, fontSize: 22 }}>
        No bookmarked posts yet
      </Text>
    </View>
  );
};
