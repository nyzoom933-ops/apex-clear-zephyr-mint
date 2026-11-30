//#region node_modules/deepmerge-ts/dist/index.mjs
/**
* Special values that tell deepmerge to perform a certain action.
*/
var actions = {
	defaultMerge: Symbol("deepmerge-ts: default merge"),
	skip: Symbol("deepmerge-ts: skip")
};
actions.defaultMerge;
/**
* The default function to update meta data.
*
* It builds and updates the hierarchy tree.
*
* @param previousMeta - The previous meta data.
* @param mergeInfo - Meta information about the current merge state.
* @returns The updated meta data.
*/
function defaultMetaDataUpdater(previousMeta, mergeInfo) {
	const ancestor = {
		key: mergeInfo.key,
		parents: mergeInfo.parents,
		values: mergeInfo.values,
		result: mergeInfo.result
	};
	const prevHierarchy = previousMeta?.hierarchy;
	return {
		...ancestor,
		hierarchy: prevHierarchy === void 0 ? [ancestor] : [...prevHierarchy, ancestor]
	};
}
/**
* The default function to filter values.
*
* It filters out undefined values.
*
* @param values - The values to filter.
* @param meta - The meta data.
* @returns The filtered values.
*/
function defaultFilterValues(values, meta) {
	return values.includes(void 0) ? values.filter((value) => value !== void 0) : values;
}
/**
* Check if the custom merge result should fall back to the default merge function.
*
* @param utils - The utils.
* @param fallback - The name of the fallback merge function.
* @param result - The result of the custom merge function.
* @returns Whether to use the default merge function.
*/
function shouldFallbackToDefault(utils, fallback, result) {
	return result === actions.defaultMerge || utils.useImplicitDefaultMerging && result === void 0 && utils.mergeFunctions[fallback] !== utils.defaultMergeFunctions[fallback];
}
/**
* Resolve custom merge functions from user options.
*
* @param options - The options passed by the user.
* @param defaultMergeFunctions - The default merge functions.
* @returns The resolved merge functions.
*/
function resolveCustomMergeFunctions(options, defaultMergeFunctions) {
	return {
		...defaultMergeFunctions,
		...Object.fromEntries(Object.entries(options).filter(([key]) => Object.hasOwn(defaultMergeFunctions, key)).map(([key, option]) => option === false ? [key, defaultMergeFunctions.mergeOthers] : typeof option === "function" ? [key, option] : [key, defaultMergeFunctions[key]]))
	};
}
/**
* The default strategy to merge arrays.
*
* @param values - The arrays.
* @param utils - The utils.
* @param meta - The meta data.
* @returns The merged array.
*/
function mergeArrays$1(values, utils, meta) {
	return values.flat();
}
/**
* The default strategy to merge sets.
*
* @param values - The sets.
* @param utils - The utils.
* @param meta - The meta data.
* @returns The merged set.
*/
function mergeSets$1(values, utils, meta) {
	const result = /* @__PURE__ */ new Set();
	for (const set of values) for (const element of set) result.add(element);
	return result;
}
/**
* The default strategy to merge other things.
*
* @param values - The other things.
* @param utils - The utils.
* @param meta - The meta data.
* @returns The merged value.
*/
function mergeOthers$1(values, utils, meta) {
	return values.at(-1);
}
/**
* The different types of objects deepmerge-ts support.
*/
var ObjectType;
(function(ObjectType) {
	ObjectType[ObjectType["NOT"] = 0] = "NOT";
	ObjectType[ObjectType["RECORD"] = 1] = "RECORD";
	ObjectType[ObjectType["ARRAY"] = 2] = "ARRAY";
	ObjectType[ObjectType["SET"] = 3] = "SET";
	ObjectType[ObjectType["MAP"] = 4] = "MAP";
	ObjectType[ObjectType["OTHER"] = 5] = "OTHER";
})(ObjectType || (ObjectType = {}));
/**
* Get the type of the given object.
*
* @param object - The object to get the type of.
* @returns The type of the given object.
*/
function getObjectType(object) {
	if (typeof object !== "object" || object === null) return ObjectType.NOT;
	if (Array.isArray(object)) return ObjectType.ARRAY;
	if (isRecord(object)) return ObjectType.RECORD;
	if (object instanceof Set) return ObjectType.SET;
	if (object instanceof Map) return ObjectType.MAP;
	return ObjectType.OTHER;
}
/**
* Get the keys of the given objects including symbol keys.
*
* Note: Only keys to enumerable properties are returned.
*
* @param objects - An array of objects to get the keys of.
* @returns A set containing all the keys of all the given objects.
*/
function getKeysOfObjects(objects) {
	const keys = /* @__PURE__ */ new Set();
	for (const currentObject of objects) {
		const stringKeys = Object.keys(currentObject);
		for (const stringKey of stringKeys) keys.add(stringKey);
		const symbols = Object.getOwnPropertySymbols(currentObject);
		if (symbols.length > 0) {
			for (const symbol of symbols) if (Object.prototype.propertyIsEnumerable.call(currentObject, symbol)) keys.add(symbol);
		}
	}
	return keys;
}
/**
* Get the keys of the given object.
*
* Note: Only keys to enumerable properties are returned.
*
* @param object - The object to get the keys of.
* @returns The keys of the given object.
*/
function getKeysOfObject(object) {
	const symbols = Object.getOwnPropertySymbols(object).filter((symbol) => Object.prototype.propertyIsEnumerable.call(object, symbol));
	return [...Object.keys(object), ...symbols];
}
/**
* Does the given object have the given property.
*
* @param object - The object to test.
* @param property - The property to test.
* @returns Whether the object has the property.
*/
function objectHasProperty(object, property) {
	return typeof object === "object" && Object.prototype.propertyIsEnumerable.call(object, property);
}
/**
* Does the given object appear to be a record.
*
* @param value - The object to check.
* @returns Whether the object is a record.
*/
function isRecord(value) {
	const prototype = Object.getPrototypeOf(value);
	if (prototype === null || prototype === Object.prototype) return true;
	const objectToString = Object.prototype.toString.call(value);
	if (objectToString !== "[object Object]" && objectToString !== "[object Module]") return false;
	const { constructor } = value;
	if (constructor === void 0) return true;
	const constructorPrototype = constructor.prototype;
	if (constructorPrototype === null || typeof constructorPrototype !== "object") return false;
	const constructorToString = Object.prototype.toString.call(constructorPrototype);
	if (constructorToString !== "[object Object]" && constructorToString !== "[object Module]") return false;
	if (!Object.hasOwn(constructorPrototype, "isPrototypeOf")) return false;
	return true;
}
/**
* If the given object is a cyclic reference in its ancestor tree, return how far down the ancestor tree the object is from its first occurrence. Otherwise, return 0.
*
* @param object - The object to check.
* @param hierarchy - The hierarchy of the object.
* @param index - The index of the object (or ancestor of) within the original values passed to the merge function.
* @returns The cyclic reference depth of the object if it is a cyclic reference, or 0 if it is not.
*/
function getCyclicReferenceDepth(object, hierarchy, index) {
	if (hierarchy === void 0 || hierarchy.length === 0) return 0;
	let mut_depth = 1;
	for (let mut_index = hierarchy.length - 1; mut_index >= 0; mut_index--) {
		const { parents } = hierarchy[mut_index];
		if (parents[index] === object || parents.includes(object)) return mut_depth;
		mut_depth += 1;
	}
	return 0;
}
/**
* Get the hierarchy array from the given meta data if present.
*
* @param meta - The meta data.
* @returns The hierarchy array or undefined.
*/
function getMetaDataHierarchy(meta) {
	return meta?.hierarchy;
}
/**
* The default strategy to merge records.
*
* @param values - The records.
* @param utils - The utils.
* @param meta - The meta data.
* @returns The merged records.
*/
function mergeRecords$1(values, utils, meta) {
	if (values.length === 2) {
		const result = {};
		const mergeProperty = (key, propValues) => {
			const propertyResult = mergeUnknowns(propValues, utils, utils.metaDataUpdater(meta, {
				key,
				parents: values,
				values: propValues,
				result
			}));
			if (propertyResult === actions.skip) return;
			if (key === "__proto__") Object.defineProperty(result, key, {
				value: propertyResult,
				configurable: true,
				enumerable: true,
				writable: true
			});
			else result[key] = propertyResult;
		};
		const firstValue = values[0];
		const secondValue = values[1];
		for (const key of getKeysOfObject(firstValue)) mergeProperty(key, objectHasProperty(secondValue, key) ? [firstValue[key], secondValue[key]] : [firstValue[key]]);
		for (const key of getKeysOfObject(secondValue)) if (!objectHasProperty(firstValue, key)) mergeProperty(key, [secondValue[key]]);
		return result;
	}
	return mergeRecordsGeneral(values, utils, meta);
}
/**
* The default strategy to merge 3 or more records.
*
* @param values - The records.
* @param utils - The utils.
* @param meta - The meta data.
* @returns The merged records.
*/
function mergeRecordsGeneral(values, utils, meta) {
	const result = {};
	for (const key of getKeysOfObjects(values)) {
		const propValues = [];
		for (const value of values) if (objectHasProperty(value, key)) propValues.push(value[key]);
		const propertyResult = mergeUnknowns(propValues, utils, utils.metaDataUpdater(meta, {
			key,
			parents: values,
			values: propValues,
			result
		}));
		if (propertyResult === actions.skip) continue;
		if (key === "__proto__") Object.defineProperty(result, key, {
			value: propertyResult,
			configurable: true,
			enumerable: true,
			writable: true
		});
		else result[key] = propertyResult;
	}
	return result;
}
/**
* The default strategy to merge maps.
*
* @param values - The maps.
* @param utils - The utils.
* @param meta - The meta data.
* @returns The merged map.
*/
function mergeMaps$1(values, utils, meta) {
	const result = /* @__PURE__ */ new Map();
	const valuesByKey = /* @__PURE__ */ new Map();
	for (const map of values) for (const [key, value] of map) {
		const mut_keyValues = valuesByKey.get(key);
		if (mut_keyValues === void 0) valuesByKey.set(key, [value]);
		else mut_keyValues.push(value);
	}
	for (const [key, keyValues] of valuesByKey) {
		const keyResult = mergeUnknowns(keyValues, utils, utils.metaDataUpdater(meta, {
			key,
			parents: values,
			values: keyValues,
			result
		}));
		if (keyResult === actions.skip) continue;
		result.set(key, keyResult);
	}
	return result;
}
/**
* Resolve any cyclic references within a non-cyclic object pointing to ancestors in meta.hierarchy.
*
* @param value - The value to resolve circular references for.
* @param utils - The utils.
* @param meta - The meta data.
* @returns The resolved value.
*/
function resolveCyclicReferences(value, utils, meta) {
	if (typeof value !== "object" || value === null) return value;
	const hierarchy = getMetaDataHierarchy(meta);
	const depth = getCyclicReferenceDepth(value, hierarchy, 0);
	if (hierarchy !== void 0 && depth > 0) return hierarchy[hierarchy.length - depth]?.result;
	if (getObjectType(value) === ObjectType.RECORD) {
		const record = value;
		let mut_changed = false;
		const result = {};
		for (const key of getKeysOfObject(record)) {
			const propVal = record[key];
			const resolvedProp = resolveCyclicReferences(propVal, utils, utils.metaDataUpdater(meta, {
				key,
				parents: [record],
				values: [propVal],
				result
			}));
			if (resolvedProp !== propVal) mut_changed = true;
			if (key === "__proto__") Object.defineProperty(result, key, {
				value: resolvedProp,
				configurable: true,
				enumerable: true,
				writable: true
			});
			else result[key] = resolvedProp;
		}
		return mut_changed ? result : value;
	}
	return value;
}
/**
* The default strategy to merge circular references.
*
* @param values - The circular references.
* @param cyclicDepths - The depth of each circular reference.
* @param utils - The utils.
* @param meta - The meta data.
* @returns The merged circular references.
*/
function mergeCircularReferences$1(values, cyclicDepths, utils, meta) {
	const depth = cyclicDepths[0];
	const hierarchy = getMetaDataHierarchy(meta);
	for (let mut_index = 1; mut_index < values.length; mut_index++) if (cyclicDepths[mut_index] !== depth) {
		const lastCyclicDepth = cyclicDepths.at(-1);
		return lastCyclicDepth === 0 ? resolveCyclicReferences(values.at(-1), utils, meta) : hierarchy?.[hierarchy.length - lastCyclicDepth]?.result;
	}
	return hierarchy?.[hierarchy.length - depth]?.result;
}
/**
* The merge functions.
*/
var mergeFunctions = {
	mergeRecords: mergeRecords$1,
	mergeArrays: mergeArrays$1,
	mergeSets: mergeSets$1,
	mergeMaps: mergeMaps$1,
	mergeCircularReferences: mergeCircularReferences$1,
	mergeOthers: mergeOthers$1
};
function deepmergeCustom(options = {}, rootMetaData) {
	const utils = getUtils$1(options, customizedDeepmerge);
	/**
	* The customized deepmerge function.
	*
	* @param objects - The objects to merge.
	* @returns The merged result.
	*/
	function customizedDeepmerge(...objects) {
		return mergeUnknowns(objects, utils, rootMetaData ?? void 0);
	}
	return customizedDeepmerge;
}
/**
* Get the utils that are available to the merge functions.
*
* @param options - The options the user specified.
* @param customizedDeepmerge - The customized deepmerge function.
* @returns The merge utils.
*/
function getUtils$1(options, customizedDeepmerge) {
	const defaultMergeFns = mergeFunctions;
	const defaultMetaDataUpd = defaultMetaDataUpdater;
	return {
		defaultMergeFunctions: defaultMergeFns,
		mergeFunctions: resolveCustomMergeFunctions(options, defaultMergeFns),
		metaDataUpdater: typeof options.metaDataUpdater === "function" ? options.metaDataUpdater : defaultMetaDataUpd,
		deepmerge: customizedDeepmerge,
		useImplicitDefaultMerging: options.enableImplicitDefaultMerging ?? false,
		filterValues: options.filterValues === false ? void 0 : typeof options.filterValues === "function" ? options.filterValues : defaultFilterValues,
		maxDepth: typeof options.maxDepth === "number" && !Number.isNaN(options.maxDepth) && options.maxDepth >= 0 ? options.maxDepth : 1e3,
		actions
	};
}
/**
* Merge unknown things.
*
* @param values - The values.
* @param utils - The utils.
* @param meta - The meta data.
* @returns The merged result.
*/
function mergeUnknowns(values, utils, meta) {
	const filteredValues = utils.filterValues?.(values, meta) ?? values;
	if (filteredValues.length === 0) return;
	const hierarchy = getMetaDataHierarchy(meta);
	const currentDepth = hierarchy?.length ?? (typeof meta === "number" ? meta : meta?.depth ?? 0);
	if (utils.maxDepth !== void 0 && currentDepth >= utils.maxDepth) return mergeOthers(filteredValues, utils, meta);
	if (filteredValues.length === 1) {
		if (hierarchy !== void 0) {
			const depth = getCyclicReferenceDepth(filteredValues[0], hierarchy, 0);
			if (depth > 0) return hierarchy[hierarchy.length - depth]?.result ?? hierarchy[hierarchy.length - depth]?.parents[0];
		}
		return mergeOthers(filteredValues, utils, meta);
	}
	const type = getObjectType(filteredValues[0]);
	if (type !== ObjectType.NOT && type !== ObjectType.OTHER) {
		if (filteredValues.length === 2) {
			if (getObjectType(filteredValues[1]) !== type) return mergeOthers(filteredValues, utils, meta);
			const d0 = getCyclicReferenceDepth(filteredValues[0], hierarchy, 0);
			const d1 = getCyclicReferenceDepth(filteredValues[1], hierarchy, 1);
			if (d0 !== 0 || d1 !== 0) return mergeCircularReferences(filteredValues, [d0, d1], utils, meta);
		} else {
			const cyclicDepths = new Array(filteredValues.length);
			cyclicDepths[0] = getCyclicReferenceDepth(filteredValues[0], hierarchy, 0);
			for (let mut_index = 1; mut_index < filteredValues.length; mut_index++) {
				if (getObjectType(filteredValues[mut_index]) !== type) return mergeOthers(filteredValues, utils, meta);
				cyclicDepths[mut_index] = getCyclicReferenceDepth(filteredValues[mut_index], hierarchy, mut_index);
			}
			if (cyclicDepths.some((depth) => depth !== 0)) return mergeCircularReferences(filteredValues, cyclicDepths, utils, meta);
		}
	}
	switch (type) {
		case ObjectType.RECORD: return mergeRecords(filteredValues, utils, meta);
		case ObjectType.ARRAY: return mergeArrays(filteredValues, utils, meta);
		case ObjectType.SET: return mergeSets(filteredValues, utils, meta);
		case ObjectType.MAP: return mergeMaps(filteredValues, utils, meta);
		default: return mergeOthers(filteredValues, utils, meta);
	}
}
/**
* Merge records.
*
* @param values - The records.
* @param utils - The utils.
* @param meta - The meta data.
* @returns The merged result.
*/
function mergeRecords(values, utils, meta) {
	const result = utils.mergeFunctions.mergeRecords(values, utils, meta);
	if (shouldFallbackToDefault(utils, "mergeRecords", result)) return utils.defaultMergeFunctions.mergeRecords(values, utils, meta);
	return result;
}
/**
* Merge arrays.
*
* @param values - The arrays.
* @param utils - The utils.
* @param meta - The meta data.
* @returns The merged result.
*/
function mergeArrays(values, utils, meta) {
	const result = utils.mergeFunctions.mergeArrays(values, utils, meta);
	if (shouldFallbackToDefault(utils, "mergeArrays", result)) return utils.defaultMergeFunctions.mergeArrays(values);
	return result;
}
/**
* Merge sets.
*
* @param values - The sets.
* @param utils - The utils.
* @param meta - The meta data.
* @returns The merged result.
*/
function mergeSets(values, utils, meta) {
	const result = utils.mergeFunctions.mergeSets(values, utils, meta);
	if (shouldFallbackToDefault(utils, "mergeSets", result)) return utils.defaultMergeFunctions.mergeSets(values);
	return result;
}
/**
* Merge maps.
*
* @param values - The maps.
* @param utils - The utils.
* @param meta - The meta data.
* @returns The merged result.
*/
function mergeMaps(values, utils, meta) {
	const result = utils.mergeFunctions.mergeMaps(values, utils, meta);
	if (shouldFallbackToDefault(utils, "mergeMaps", result)) return utils.defaultMergeFunctions.mergeMaps(values, utils, meta);
	return result;
}
/**
* Merge circular references.
*
* @param values - The circular references.
* @param cyclicDepths - The depth of each circular reference.
* @param utils - The utils.
* @param meta - The meta data.
* @returns The merged result.
*/
function mergeCircularReferences(values, cyclicDepths, utils, meta) {
	const result = utils.mergeFunctions.mergeCircularReferences(values, cyclicDepths, utils, meta);
	if (shouldFallbackToDefault(utils, "mergeCircularReferences", result)) return utils.defaultMergeFunctions.mergeCircularReferences(values, cyclicDepths, utils, meta);
	return result;
}
/**
* Merge other things.
*
* @param values - The other things.
* @param utils - The utils.
* @param meta - The meta data.
* @returns The merged result.
*/
function mergeOthers(values, utils, meta) {
	const result = utils.mergeFunctions.mergeOthers(values, utils, meta);
	if (shouldFallbackToDefault(utils, "mergeOthers", result)) return utils.defaultMergeFunctions.mergeOthers(values);
	return result;
}
//#endregion
export { deepmergeCustom as t };
