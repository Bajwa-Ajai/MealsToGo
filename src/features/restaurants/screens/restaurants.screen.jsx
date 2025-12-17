import React from "react";
import { View } from "react-native";
import { Searchbar } from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";
import { styled } from "styled-components/native";
import { RestaurantInfoCard } from "../component/restaurant-info-card.component";

const SafeArea = styled(SafeAreaView)`
  flex: 1;
  background-color: #fff;
`;

const SearchBarContainer = styled(View)`
  padding: ${(props) => props.theme.space[3]};
  background-color: ${(props) => props.theme.colors.bg.primary};
`;

const ContentContainer = styled(View)`
  flex: 1;
  background-color: ${(props) => props.theme.colors.bg.primary};
`;

export const RestaurantScreen = () => {
  const [searchQuery, setSearchQuery] = React.useState("");

  return (
    <>
      <SafeArea>
        <SearchBarContainer>
          <Searchbar
            placeholder="Search"
            onChangeText={setSearchQuery}
            value={searchQuery}
          />
        </SearchBarContainer>

        <ContentContainer>
          <RestaurantInfoCard />
        </ContentContainer>
      </SafeArea>
    </>
  );
};
