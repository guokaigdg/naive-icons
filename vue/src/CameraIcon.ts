import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps } from './iconProps';

export const CameraIcon = defineComponent({
  name: 'CameraIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M6 19Q6 14 11 14H16L20 9H29L33 14H38Q42 14 42 19V35Q42 39 38 39H10Q6 39 6 35Z', fill: '#264653' }));
      children.push(h('circle', { cx: '24', cy: '26', r: '10', fill: '#FAEDCD' }));
      children.push(h('circle', { cx: '24', cy: '26', r: '5', fill: '#2A9D8F' }));
      children.push(h('circle', { cx: '36', cy: '19', r: '2', fill: '#E9C46A', stroke: 'none' }));
      const labelled = Boolean(props.title || attrs['aria-label'] || attrs['aria-labelledby'] || attrs.role);
      return h(
        'svg',
        {
          viewBox: '0 0 48 48',
          xmlns: 'http://www.w3.org/2000/svg',
          fill: 'none',
          'stroke-linecap': 'round',
          'stroke-linejoin': 'round',
          role: props.title ? 'img' : undefined,
          'aria-hidden': labelled ? undefined : true,
          ...normalizeIconProps({ ...props, ...attrs }),
        },
        children,
      );
    };
  },
});

export default CameraIcon;
