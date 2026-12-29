'use strict';
// Offline ShopPOS. Data never uses a remote service.
const storageKey=window.shopPOSStorageKey||((key)=>key);
const syncMeta=null,syncStatus='Local mode';
function syncMark(){}
function syncNow(){}
function syncAction(){}
const snapshotArrays=['products','categories','customers','suppliers','sales','expenses','purchases','movements','returns','discounts','taxes','staff','shifts','paymentMethods','savedCarts'];
function validateSnapshot(value){
 if(!value||typeof value.settings?.storeName!=='string'||!value.settings.storeName.trim()||typeof value.settings.owner!=='string'||!value.settings.owner.trim()||!snapshotArrays.every(k=>Array.isArray(value[k])&&value[k].every(r=>r&&typeof r.id==='string')))throw new Error('Invalid shop backup.');
 for(const product of value.products)if(typeof product.name!=='string'||typeof product.sku!=='string'||!['price','cost','stock'].every(k=>Number.isFinite(product[k])&&product[k]>=0))throw new Error('Invalid product data.');
 for(const sale of value.sales)if(!Array.isArray(sale.items)||!Number.isFinite(sale.total)||sale.total<0||typeof sale.customer!=='string')throw new Error('Invalid sales data.');
 if(value.settings.tax!=null&&(!Number.isFinite(value.settings.tax)||value.settings.tax<0||value.settings.tax>100))throw new Error('Invalid tax settings.');
 return value;
}
function syncScreen(){return head('Data Transfer','Move your shop records between devices.')+panel('Backup and restore','<div class="notice">Export a JSON backup from your main device. On the other device, create a local shop account and import that backup. Restoring replaces that profile’s records; keep a current backup first. No live synchronization occurs.</div>'+link('backup','Open Data & Backup','download','btn primary'))}
