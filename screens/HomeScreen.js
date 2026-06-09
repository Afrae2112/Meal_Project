import React, { useState, useEffect } from "react";

import {
  View,
  Text,
  FlatList,
  Image,
  Pressable,
  TextInput,
  ActivityIndicator,
  StyleSheet
} from "react-native";

export default function HomeScreen({ navigation }) {

  // liste des catégories
  const [categories, setCategories] = useState([]);

  // liste des plats
  const [meals, setMeals] = useState([]);

  // catégorie choisie
  const [selectedCategory, setSelectedCategory] = useState("");

  // texte écrit dans recherche
  const [search, setSearch] = useState("");

  // chargement
  const [loading, setLoading] = useState(true);

  // récupérer les catégories
  useEffect(() => {

    fetch("https://www.themealdb.com/api/json/v1/1/categories.php")
      .then((response) => response.json())
      .then((data) => {

        setCategories(data.categories);

        if (data.categories.length > 0) {
          setSelectedCategory(
            data.categories[0].strCategory
          );
        }
      })
      .catch((error) => {
        console.log(error);
      });

  }, []);

  // récupérer les plats selon la catégorie
  useEffect(() => {

    if (selectedCategory !== "") {

      setLoading(true);

      fetch(
        `https://www.themealdb.com/api/json/v1/1/filter.php?c=${selectedCategory}`
      )
        .then((response) => response.json())
        .then((data) => {

          setMeals(data.meals);
          setLoading(false);

        })
        .catch((error) => {
          console.log(error);
        });
    }

  }, [selectedCategory]);

  // recherche par nom
  function chercherPlat() {

    if (search === "") {
      return;
    }

    setLoading(true);

    fetch(
      `https://www.themealdb.com/api/json/v1/1/search.php?s=${search}`
    )
      .then((response) => response.json())
      .then((data) => {

        if (data.meals) {
          setMeals(data.meals);
        } else {
          setMeals([]);
        }

        setSelectedCategory("");
        setLoading(false);

      })
      .catch((error) => {
        console.log(error);
      });
  }

  return (
    <View style={styles.container}>

      {/* Recherche */}

      <View style={styles.searchContainer}>

        <TextInput
          style={styles.input}
          placeholder="Nom du plat"
          value={search}
          onChangeText={(text) => setSearch(text)}
        />

        <Pressable
          style={styles.button}
          onPress={chercherPlat}
        >
          <Text style={styles.buttonText}>OK</Text>
        </Pressable>

      </View>

      {/* Catégories */}

      <FlatList
        horizontal
        data={categories}
        keyExtractor={(item) => item.idCategory}
        showsHorizontalScrollIndicator={false}
        renderItem={({ item }) => (

          <Pressable
            style={styles.categoryCard}
            onPress={() => {

              setSelectedCategory(item.strCategory);
              setSearch("");

            }}
          >

            <Image
              source={{
                uri: item.strCategoryThumb
              }}
              style={styles.categoryImage}
            />

            <Text>{item.strCategory}</Text>

          </Pressable>

        )}
      />

      {/* Titre */}

      <Text style={styles.title}>
        {selectedCategory !== ""
          ? selectedCategory
          : "Résultat recherche"}
      </Text>

      {/* Affichage */}

      {loading ? (

        <ActivityIndicator
          size="large"
          color="red"
          style={{ marginTop: 20 }}
        />

      ) : (

        <FlatList
          data={meals}
          numColumns={2}
          keyExtractor={(item) => item.idMeal}
          renderItem={({ item }) => (

            <Pressable
              style={styles.card}
              onPress={() =>
                navigation.navigate(
                  "Details",
                  {
                    mealId: item.idMeal
                  }
                )
              }
            >

              <Image
                source={{
                  uri: item.strMealThumb
                }}
                style={styles.image}
              />

              <Text style={styles.name}>
                {item.strMeal}
              </Text>

            </Pressable>

          )}
        />

      )}

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "white"
  },

  searchContainer: {
    flexDirection: "row",
    padding: 10
  },

  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "gray",
    borderRadius: 5,
    padding: 8
  },

  button: {
    backgroundColor: "red",
    marginLeft: 5,
    padding: 10,
    borderRadius: 5
  },

  buttonText: {
    color: "white"
  },

  categoryCard: {
    margin: 10,
    alignItems: "center"
  },

  categoryImage: {
    width: 50,
    height: 50
  },

  title: {
    fontSize: 18,
    fontWeight: "bold",
    margin: 10
  },

  card: {
    flex: 1,
    margin: 5,
    backgroundColor: "#f5f5f5",
    padding: 5,
    borderRadius: 5
  },

  image: {
    width: "100%",
    height: 120
  },

  name: {
    textAlign: "center",
    marginTop: 5
  }

});