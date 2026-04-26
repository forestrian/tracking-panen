var wms_layers = [];


        var lyr_BASEMAPTRACKING_0 = new ol.layer.Tile({
            'title': 'BASEMAP TRACKING',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_LTW1_Blok_1 = new ol.format.GeoJSON();
var features_LTW1_Blok_1 = format_LTW1_Blok_1.readFeatures(json_LTW1_Blok_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LTW1_Blok_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LTW1_Blok_1.addFeatures(features_LTW1_Blok_1);
var lyr_LTW1_Blok_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LTW1_Blok_1, 
                style: style_LTW1_Blok_1,
                popuplayertitle: 'LTW1_Blok',
                interactive: true,
                title: '<img src="styles/legend/LTW1_Blok_1.png" /> LTW1_Blok'
            });
var format_geo3_2 = new ol.format.GeoJSON();
var features_geo3_2 = format_geo3_2.readFeatures(json_geo3_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_geo3_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_geo3_2.addFeatures(features_geo3_2);
var lyr_geo3_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_geo3_2, 
                style: style_geo3_2,
                popuplayertitle: 'geo3',
                interactive: true,
    title: 'geo3<br />\
    <img src="styles/legend/geo3_2_0.png" /> OD006<br />\
    <img src="styles/legend/geo3_2_1.png" /> OD009<br />\
    <img src="styles/legend/geo3_2_2.png" /> OD010<br />\
    <img src="styles/legend/geo3_2_3.png" /> OD013<br />\
    <img src="styles/legend/geo3_2_4.png" /> <br />' });

lyr_BASEMAPTRACKING_0.setVisible(true);lyr_LTW1_Blok_1.setVisible(true);lyr_geo3_2.setVisible(true);
var layersList = [lyr_BASEMAPTRACKING_0,lyr_LTW1_Blok_1,lyr_geo3_2];
lyr_LTW1_Blok_1.set('fieldAliases', {'id': 'id', 'blok': 'blok', 'afdeling': 'afdeling', 'blockcode': 'blockcode', 'cmp_office': 'cmp_office', 'sitecode': 'sitecode', });
lyr_geo3_2.set('fieldAliases', {'ID_MODEL': 'ID_MODEL', 'blockcode': 'blockcode', 'AFDCODE': 'AFDCODE', 'LUAS_HA': 'LUAS_HA', 'TIME': 'TIME', 'LAT': 'LAT', 'LON': 'LON', 'ELEVATION': 'ELEVATION', 'ACCURACY': 'ACCURACY', 'BEARING': 'BEARING', 'SPEED': 'SPEED', 'SATELLITES': 'SATELLITES', 'PROVIDER': 'PROVIDER', 'SOURCEFILE': 'SOURCEFILE', 'TANGGAL': 'TANGGAL', 'JAM': 'JAM', 'NPK': 'NPK', 'NAME': 'NAME', 'POSITION TITLE': 'POSITION TITLE', });
lyr_LTW1_Blok_1.set('fieldImages', {'id': '', 'blok': '', 'afdeling': '', 'blockcode': '', 'cmp_office': '', 'sitecode': '', });
lyr_geo3_2.set('fieldImages', {'ID_MODEL': '', 'blockcode': '', 'AFDCODE': '', 'LUAS_HA': '', 'TIME': '', 'LAT': '', 'LON': '', 'ELEVATION': '', 'ACCURACY': '', 'BEARING': '', 'SPEED': '', 'SATELLITES': '', 'PROVIDER': '', 'SOURCEFILE': '', 'TANGGAL': '', 'JAM': '', 'NPK': '', 'NAME': '', 'POSITION TITLE': '', });
lyr_LTW1_Blok_1.set('fieldLabels', {'id': 'no label', 'blok': 'no label', 'afdeling': 'no label', 'blockcode': 'inline label - visible with data', 'cmp_office': 'no label', 'sitecode': 'no label', });
lyr_geo3_2.set('fieldLabels', {'ID_MODEL': 'no label', 'blockcode': 'inline label - visible with data', 'AFDCODE': 'no label', 'LUAS_HA': 'no label', 'TIME': 'no label', 'LAT': 'no label', 'LON': 'no label', 'ELEVATION': 'no label', 'ACCURACY': 'no label', 'BEARING': 'no label', 'SPEED': 'no label', 'SATELLITES': 'no label', 'PROVIDER': 'no label', 'SOURCEFILE': 'no label', 'TANGGAL': 'no label', 'JAM': 'no label', 'NPK': 'no label', 'NAME': 'no label', 'POSITION TITLE': 'no label', });
lyr_geo3_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});