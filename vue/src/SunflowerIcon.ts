import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps } from './iconProps';

export const SunflowerIcon = defineComponent({
  name: 'SunflowerIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('ellipse', { cx: '24', cy: '12', rx: '5', ry: '7', fill: '#E9C46A' }));
      children.push(
        h('g', { transform: 'rotate(45 24 24)' }, [
          h('ellipse', { cx: '24', cy: '12', rx: '5', ry: '7', fill: '#E9C46A' }),
        ]),
      );
      children.push(
        h('g', { transform: 'rotate(90 24 24)' }, [
          h('ellipse', { cx: '24', cy: '12', rx: '5', ry: '7', fill: '#E9C46A' }),
        ]),
      );
      children.push(
        h('g', { transform: 'rotate(135 24 24)' }, [
          h('ellipse', { cx: '24', cy: '12', rx: '5', ry: '7', fill: '#E9C46A' }),
        ]),
      );
      children.push(
        h('g', { transform: 'rotate(180 24 24)' }, [
          h('ellipse', { cx: '24', cy: '12', rx: '5', ry: '7', fill: '#E9C46A' }),
        ]),
      );
      children.push(
        h('g', { transform: 'rotate(225 24 24)' }, [
          h('ellipse', { cx: '24', cy: '12', rx: '5', ry: '7', fill: '#E9C46A' }),
        ]),
      );
      children.push(
        h('g', { transform: 'rotate(270 24 24)' }, [
          h('ellipse', { cx: '24', cy: '12', rx: '5', ry: '7', fill: '#E9C46A' }),
        ]),
      );
      children.push(
        h('g', { transform: 'rotate(315 24 24)' }, [
          h('ellipse', { cx: '24', cy: '12', rx: '5', ry: '7', fill: '#E9C46A' }),
        ]),
      );
      children.push(h('circle', { cx: '24', cy: '24', r: '9', fill: '#8B5E3C' }));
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

export default SunflowerIcon;
