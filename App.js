import React, { useState } from 'react';
import { View, Text, TextInput, FlatList, TouchableOpacity, StatusBar, StyleSheet, Image } from 'react-native';

const SearchIcon = ({ color, size }) => (
  <View style={{ width: size, height: size }}>
    <View style={{ width: size * 0.7, height: size * 0.7, borderRadius: size * 0.35, borderWidth: size * 0.1, borderColor: color }} />
    <View style={{ width: size * 0.12, height: size * 0.45, backgroundColor: color, position: 'absolute', bottom: size * 0.02, right: size * 0.12, transform: [{ rotate: '-45deg' }], borderRadius: 2 }} />
  </View>
);

const FilmIcon = ({ color, size }) => (
  <View style={{ width: size, height: size, borderWidth: size * 0.1, borderColor: color, borderRadius: size * 0.1, flexDirection: 'row', justifyContent: 'space-between', padding: size * 0.08 }}>
    <View style={{ width: size * 0.15, height: '100%', justifyContent: 'space-around' }}>
       <View style={{ width: size * 0.15, height: size * 0.15, backgroundColor: color, borderRadius: size * 0.05 }} />
       <View style={{ width: size * 0.15, height: size * 0.15, backgroundColor: color, borderRadius: size * 0.05 }} />
    </View>
    <View style={{ width: size * 0.15, height: '100%', justifyContent: 'space-around' }}>
       <View style={{ width: size * 0.15, height: size * 0.15, backgroundColor: color, borderRadius: size * 0.05 }} />
       <View style={{ width: size * 0.15, height: size * 0.15, backgroundColor: color, borderRadius: size * 0.05 }} />
    </View>
  </View>
);

const ChevronRightIcon = ({ color, size }) => (
  <View style={{ width: size * 0.4, height: size * 0.4, borderTopWidth: size * 0.12, borderRightWidth: size * 0.12, borderColor: color, transform: [{ rotate: '45deg' }], marginLeft: -size * 0.1 }} />
);

const MARVEL_MOVIES = [
  { 
    id: '1', 
    title: 'Homem de Ferro', 
    year: '2008', 
    duration: '2h 6m', 
    image: require('./assets/ironMan.png'), 
  },
  { 
    id: '2', 
    title: 'O Incrível Hulk', 
    year: '2008', 
    duration: '1h 52m', 
    image: require('./assets/hulk.png'), 
  },
  { 
    id: '3', 
    title: 'Homem de Ferro 2', 
    year: '2010', 
    duration: '2h 4m', 
    image: require('./assets/ironMan_2.png'), 
  },
  { 
    id: '4', 
    title: 'Homem Aranha', 
    year: '2002', 
    duration: '2h 1m', 
    image: require('./assets/homemAranha.png'), 
  },
];

const MovieCard = ({ item }) => (
  <TouchableOpacity activeOpacity={0.6} style={styles.cardContainer}>
    <View style={styles.card}>
      <View style={styles.thumbnailContainer}>
        <Image source={item.image} style={styles.thumbnailImage} resizeMode="cover" />
      </View>
      
      <View style={styles.infoContainer}>
        <View>
          <Text style={styles.titleText}>
            {item.title}
          </Text>
        </View>

        <View style={styles.detailsRow}>
          <View style={styles.metaInfo}>
            <Text style={styles.metaText}>{item.year}</Text>
            <View style={styles.dot} />
            <Text style={styles.metaText}>{item.duration}</Text>
          </View>
          <ChevronRightIcon color="#6b7280" size={18} />
        </View>
      </View>
    </View>
  </TouchableOpacity>
);

export default function App() {
  const [searchText, setSearchText] = useState('');
  
  const filteredMovies = MARVEL_MOVIES.filter(movie => 
    movie.title.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#E23636" />
      <View style={styles.header}>
        
        <View style={styles.headerTitleContainer}>
          <Text style={styles.marvelText}>MARVEL</Text>
          <View style={styles.studiosBadge}>
            <Text style={styles.studiosText}>STUDIOS</Text>
          </View>
        </View>

        <View style={styles.searchContainer}>
          <SearchIcon color="#d1d5db" size={18} />
          <TextInput
            placeholder="Procurar filmes..."
            placeholderTextColor="#d1d5db"
            style={styles.searchInput}
            value={searchText}
            onChangeText={setSearchText}
          />
        </View>
      </View>

      <FlatList
        data={filteredMovies}
        keyExtractor={item => item.id}
        renderItem={({ item }) => <MovieCard item={item} />}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={() => (
          <View style={styles.emptyContainer}>
            <FilmIcon color="#4b5563" size={48} />
            <Text style={styles.emptyText}>Nenhum filme encontrado.</Text>
          </View>
        )}
      />

      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem}>
          <FilmIcon color="#E23636" size={24} />
          <Text style={styles.navTextActive}>Filmes</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem}>
          <View style={styles.profileAvatar} />
          <Text style={styles.navText}>Perfil</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a0a',
  },
  header: {
    backgroundColor: '#E23636',
    paddingTop: 48,
    paddingBottom: 24,
    paddingHorizontal: 24,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    zIndex: 10,
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 6.68,
  },
  headerTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  marvelText: {
    fontSize: 30,
    fontWeight: '900',
    color: '#ffffff',
    letterSpacing: -1,
    textTransform: 'uppercase',
  },
  studiosBadge: {
    backgroundColor: '#ffffff',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
  },
  studiosText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#E23636',
  },
  searchContainer: {
    marginTop: 20,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.2)',
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  searchInput: {
    flex: 1,
    marginLeft: 12,
    color: '#ffffff',
  },
  listContent: {
    padding: 16,
    paddingBottom: 100,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 80,
    opacity: 0.5,
  },
  emptyText: {
    color: '#6b7280',
    marginTop: 16,
  },
  cardContainer: {
    marginBottom: 16,
  },
  card: {
    backgroundColor: '#242424',
    borderRadius: 16,
    overflow: 'hidden',
    flexDirection: 'row',
    height: 128,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  thumbnailContainer: {
    width: 112,
    position: 'relative',
    overflow: 'hidden',
  },
  thumbnailImage: {
    width: '100%',
    height: '100%',
    borderTopLeftRadius: 16,
    borderBottomLeftRadius: 16,
  },
  iconOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  infoContainer: {
    padding: 16,
    flex: 1,
    justifyContent: 'space-between',
  },
  phaseText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#E23636',
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    marginBottom: 4,
  },
  titleText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
    lineHeight: 22,
  },
  detailsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  metaInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  metaText: {
    fontSize: 14,
    color: '#9ca3af',
  },
  dot: {
    width: 4,
    height: 4,
    backgroundColor: '#4b5563',
    borderRadius: 2,
  },
  bottomNav: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    backgroundColor: '#1a1a1a',
    borderTopWidth: 1,
    borderColor: '#262626',
    paddingHorizontal: 32,
    paddingVertical: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  navItem: {
    alignItems: 'center',
  },
  navTextActive: {
    fontSize: 10,
    marginTop: 4,
    fontWeight: '600',
    color: '#E23636',
  },
  navText: {
    fontSize: 10,
    marginTop: 4,
    color: '#9ca3af',
  },
  profileAvatar: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#4b5563',
    borderWidth: 1,
    borderColor: '#9ca3af',
  },
});