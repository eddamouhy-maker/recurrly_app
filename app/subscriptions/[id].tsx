import { Link, useLocalSearchParams } from "expo-router";
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

const SubscriptionDetails = () => {
    const {id} = useLocalSearchParams<{id: string}>();
    return (

        <View>
            <Text>Subscription Details : {id}</Text>
            <Link href={"/"} >Go back</Link>
        </View>
    )
}

export default SubscriptionDetails

const styles = StyleSheet.create({})
