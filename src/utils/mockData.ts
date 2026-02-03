// Mock data with both Chinese and English names
export const COOK_DISHES = [
    { id: '1', name: '番茄炒蛋', nameEn: 'Tomato Egg Stir-fry', type: '简单', typeEn: 'Simple' },
    { id: '2', name: '麻婆豆腐', nameEn: 'Mapo Tofu', type: '辣', typeEn: 'Spicy' },
    { id: '3', name: '宫保鸡丁', nameEn: 'Kung Pao Chicken', type: '经典', typeEn: 'Classic' },
    { id: '4', name: '青椒肉丝', nameEn: 'Green Pepper Pork', type: '咸香', typeEn: 'Savory' },
    { id: '5', name: '清蒸鱼', nameEn: 'Steamed Fish', type: '健康', typeEn: 'Healthy' },
    { id: '6', name: '蛋炒饭', nameEn: 'Fried Rice', type: '快手', typeEn: 'Quick' },
    { id: '7', name: '红烧肉', nameEn: 'Braised Pork Belly', type: '硬菜', typeEn: 'Rich' },
    { id: '8', name: '可乐鸡翅', nameEn: 'Cola Chicken Wings', type: '简单', typeEn: 'Simple' },
    { id: '9', name: '酸辣土豆丝', nameEn: 'Spicy Shredded Potatoes', type: '下饭', typeEn: 'Appetizing' },
    { id: '10', name: '西红柿牛腩', nameEn: 'Tomato Beef Stew', type: '炖菜', typeEn: 'Stew' },
];

export const DELIVERY_CATEGORIES = [
    { id: '1', name: '麦当劳/肯德基', nameEn: 'McDonalds / KFC', type: '快餐', typeEn: 'Fast Food' },
    { id: '2', name: '披萨', nameEn: 'Pizza', type: '西餐', typeEn: 'Western' },
    { id: '3', name: '烧烤串串', nameEn: 'BBQ Skewers', type: '夜宵', typeEn: 'Night Snack' },
    { id: '4', name: '米线/过桥米线', nameEn: 'Rice Noodles', type: '中餐', typeEn: 'Chinese' },
    { id: '5', name: '奶茶+炸鸡', nameEn: 'Bubble Tea + Fried Chicken', type: '治愈', typeEn: 'Comfort' },
    { id: '6', name: '轻食沙拉', nameEn: 'Salad / Poke Bowl', type: '健康', typeEn: 'Healthy' },
    { id: '7', name: '川菜/火锅', nameEn: 'Sichuan Cuisine', type: '辣', typeEn: 'Spicy' },
    { id: '8', name: '汉堡薯条', nameEn: 'Burger & Fries', type: '快餐', typeEn: 'Fast Food' },
    { id: '9', name: '日料寿司', nameEn: 'Japanese Sushi', type: '日式', typeEn: 'Japanese' },
    { id: '10', name: '粤菜/早茶', nameEn: 'Cantonese Dim Sum', type: '粤菜', typeEn: 'Cantonese' },
];

export const NEARBY_MOCK = [
    { id: '1', name: '街角小馆', nameEn: 'Corner Bistro', type: '咖啡', typeEn: 'Cafe', distance: '200m' },
    { id: '2', name: '麻辣香锅', nameEn: 'Spicy Pot House', type: '中餐', typeEn: 'Chinese', distance: '500m' },
    { id: '3', name: '汉堡王', nameEn: 'Burger King', type: '快餐', typeEn: 'Fast Food', distance: '100m' },
    { id: '4', name: '寿司快线', nameEn: 'Sushi Express', type: '日料', typeEn: 'Japanese', distance: '800m' },
    { id: '5', name: '面馆', nameEn: 'Noodle Bar', type: '中餐', typeEn: 'Chinese', distance: '300m' },
];

export const POPULAR_CATEGORIES = [
    { id: '1', name: '火锅', nameEn: 'Hot Pot', icon: '🔥' },
    { id: '2', name: '汉堡', nameEn: 'Burger', icon: '🍔' },
    { id: '3', name: '寿司', nameEn: 'Sushi', icon: '🍣' },
    { id: '4', name: '咖啡', nameEn: 'Coffee', icon: '☕' },
    { id: '5', name: '沙拉', nameEn: 'Salad', icon: '🥗' },
    { id: '6', name: '拉面', nameEn: 'Ramen', icon: '🍜' },
];

export const RECENT_HISTORY = [
    { id: '1', name: '必胜客', nameEn: 'Pizza Hut', time: 'Yesterday', type: 'Delivery', icon: '🍕' },
    { id: '2', name: '星巴克', nameEn: 'Starbucks', time: '2 days ago', type: 'Go Out', icon: '☕' },
];

// Helper to get localized name
export const getLocalizedName = (item: any, lang: string) => {
    return lang === 'zh' ? item.name : (item.nameEn || item.name);
};

export const getLocalizedType = (item: any, lang: string) => {
    return lang === 'zh' ? item.type : (item.typeEn || item.type);
};
