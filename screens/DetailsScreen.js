import React, { useState, useEffect } from "react";

import {
  View,
  Text,
  Image,
  ScrollView,
  ActivityIndicator,
  StyleSheet
} from "react-native";

export default function DetailsScreen({ route }) {

  const { mealId } = route.params;

  const [meal, setMeal] = useState(null);

  const [loading, setLoading] = useState(true);

  // récupérer les détails du plat
  useEffect(() => {

    fetch(
      `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealId}`
    )
      .then((response) => response.json())
      .then((data) => {

        setMeal(data.meals[0]);

        setLoading(false);

      })
      .catch((error) => {
        console.log(error);
      });

  }, []);

  if (loading) {

    return (
      <ActivityIndicator
        size="large"
        color="red"
        style={{ flex: 1 }}
      />
    );
  }

  // tableau ingrédients
  let ingredients = [];

  for (let i = 1; i <= 20; i++) {

    let ingredient =
      meal["strIngredient" + i];

    let mesure =
      meal["strMeasure" + i];

    if (
      ingredient &&
      ingredient !== ""
    ) {

      ingredients.push({
        ingredient: ingredient,
        mesure: mesure
      });
    }
  }

  return (

    <ScrollView style={styles.container}>

      <Image
        source={{
          uri: meal.strMealThumb
        }}
        style={styles.image}
      />

      <View style={styles.content}>

        <Text style={styles.title}>
          {meal.strMeal}
        </Text>

        <Text>
          Origine : {meal.strArea}
        </Text>

        <Text>
          Catégorie : {meal.strCategory}
        </Text>

        {/* Ingrédients */}

        <Text style={styles.section}>
          Ingrédients
        </Text>

        {ingredients.map((item, index) => (

          <Text key={index}>
            • {item.ingredient} - {item.mesure}
          </Text>

        ))}

        {/* Instructions */}

        <Text style={styles.section}>
          Préparation
        </Text>

        <Text style={styles.instructions}>
          {meal.strInstructions}
        </Text>

      </View>

    </ScrollView>

  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "white"
  },

  image: {
    width: "100%",
    height: 250
  },

  content: {
    padding: 15
  },

  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 10
  },

  section: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 20,
    marginBottom: 10,
    color: "red"
  },

  instructions: {
    lineHeight: 22
  }

});